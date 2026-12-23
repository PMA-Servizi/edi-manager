import { LineIdentifier } from '@/modules/lines/lines.types.js';
import {
  CompleteParsedLineData,
  ParsedLineDataMap,
} from '@/modules/parsers/parsers.types.js';

type SingleSearchOptions<T extends keyof ParsedLineDataMap> = {
  identifier: keyof ParsedLineDataMap[T] & LineIdentifier;
  errorOnNotFound?: Error;
};
type SingleSearchResult<
  T extends keyof ParsedLineDataMap,
  C extends SingleSearchOptions<T>,
> = C extends { errorOnNotFound: Error }
  ? ParsedLineDataMap[T][C['identifier']]
  : ParsedLineDataMap[T][C['identifier']] | null;

type ArraySearchOptions<T extends keyof ParsedLineDataMap> = {
  identifier: keyof ParsedLineDataMap[T] & LineIdentifier;
  errorOnEmpty?: Error;
};
type ArraySearchResult<
  T extends keyof ParsedLineDataMap,
  C extends ArraySearchOptions<T>,
> = C extends { errorOnEmpty: Error }
  ? ParsedLineDataMap[T][C['identifier']][]
  : ParsedLineDataMap[T][C['identifier']][] | null;

type LinesDataGroupChildConfiguration<T extends keyof ParsedLineDataMap> = {
  identifier: keyof ParsedLineDataMap[T] & LineIdentifier;
  multiple: boolean;
  stopOn?: (keyof ParsedLineDataMap[T] & LineIdentifier)[];
  children?: Record<string, LinesDataGroupChildConfiguration<T>>;
};
type ChildGroupResult<
  T extends keyof ParsedLineDataMap,
  C extends LinesDataGroupChildConfiguration<T>,
> = C extends {
  children: infer Ch extends Record<
    string,
    LinesDataGroupChildConfiguration<T>
  >;
}
  ? ParsedLineDataMap[T][C['identifier']] & {
      [K in keyof Ch]: ChildResult<T, Ch[K]>;
    }
  : ParsedLineDataMap[T][C['identifier']];
type ChildResult<
  T extends keyof ParsedLineDataMap,
  C extends LinesDataGroupChildConfiguration<T>,
> = C['multiple'] extends true
  ? ChildGroupResult<T, C>[] | null
  : ChildGroupResult<T, C> | null;

type SingleGroupSearchOptions<T extends keyof ParsedLineDataMap> = {
  identifier: keyof ParsedLineDataMap[T] & LineIdentifier;
  errorOnNotFound?: Error;
  children: Record<string, LinesDataGroupChildConfiguration<T>>;
};
type SingleGroupSearchResult<
  T extends keyof ParsedLineDataMap,
  C extends SingleGroupSearchOptions<T>,
> = C extends { errorOnNotFound: Error }
  ? ParsedLineDataMap[T][C['identifier']] & {
      [K in keyof C['children']]: ChildResult<T, C['children'][K]>;
    }
  : | (ParsedLineDataMap[T][C['identifier']] & {
        [K in keyof C['children']]: ChildResult<T, C['children'][K]>;
      })
    | null;

type ArrayGroupSearchOptions<T extends keyof ParsedLineDataMap> = {
  identifier: keyof ParsedLineDataMap[T] & LineIdentifier;
  errorOnEmpty?: Error;
  children: Record<string, LinesDataGroupChildConfiguration<T>>;
};
type ArrayGroupSearchResult<
  T extends keyof ParsedLineDataMap,
  C extends ArrayGroupSearchOptions<T>,
> = C extends { errorOnEmpty: Error }
  ? (ParsedLineDataMap[T][C['identifier']] & {
      [K in keyof C['children']]: ChildResult<T, C['children'][K]>;
    })[]
  : | (ParsedLineDataMap[T][C['identifier']] & {
        [K in keyof C['children']]: ChildResult<T, C['children'][K]>;
      })[]
    | null;

export class LineReader<T extends keyof ParsedLineDataMap> {
  constructor(readonly linesData: CompleteParsedLineData<T>[]) {}

  getLinesDataItem<C extends SingleSearchOptions<T>>({
    identifier,
    errorOnNotFound,
  }: C): SingleSearchResult<T, C> {
    const item =
      this.linesData.find((line) => line.identifier === identifier)?.data ??
      null;
    if (errorOnNotFound && !item) throw errorOnNotFound;
    return item as SingleSearchResult<T, C>;
  }

  getLinesDataArray<C extends ArraySearchOptions<T>>({
    identifier,
    errorOnEmpty,
  }: C): ArraySearchResult<T, C> {
    const items = this.linesData
      .filter((line) => line.identifier === identifier)
      .map((item) => item.data);
    if (items.length === 0 && errorOnEmpty) throw errorOnEmpty;

    return (items.length ? items : null) as ArraySearchResult<T, C>;
  }

  private buildLinesDataGroup(
    index: number,
    children: Record<string, LinesDataGroupChildConfiguration<T>>,
  ): Record<string, unknown> {
    const childrenData = {} as Record<string, unknown>;

    for (const child of Object.entries(children)) {
      const [propertyName, childConfig] = child;
      const subset = [];

      for (let i = index + 1; i < this.linesData.length; i++) {
        const item = this.linesData[i];

        if (childConfig.stopOn && childConfig.stopOn.includes(item.identifier))
          break;
        else if (
          !childConfig.stopOn &&
          item.identifier !== childConfig.identifier
        )
          break;

        if (item.identifier !== childConfig.identifier) continue;

        const completeItemData = childConfig.children
          ? {
              ...item.data,
              ...this.buildLinesDataGroup(i, childConfig.children),
            }
          : item.data;

        if (!childConfig.multiple) {
          childrenData[propertyName] = completeItemData;
          break;
        }

        subset.push(completeItemData);
      }

      if (childConfig.multiple)
        childrenData[propertyName] = subset.length ? subset : null;
    }
    return childrenData;
  }

  getLinesDataGroup<C extends SingleGroupSearchOptions<T>>({
    identifier,
    errorOnNotFound,
    children,
  }: C): SingleGroupSearchResult<T, C> {
    const itemIndex = this.linesData.findIndex(
      (line) => line.identifier === identifier,
    );
    if (errorOnNotFound && itemIndex === -1) throw errorOnNotFound;
    const result =
      itemIndex === -1
        ? null
        : {
            ...this.linesData[itemIndex].data,
            ...this.buildLinesDataGroup(itemIndex, children),
          };
    return result as SingleGroupSearchResult<T, C>;
  }

  getLinesDataGroupArray<C extends ArrayGroupSearchOptions<T>>({
    identifier,
    errorOnEmpty,
    children,
  }: C): ArrayGroupSearchResult<T, C> {
    const result = [];

    for (const [itemIndex, item] of this.linesData.entries()) {
      if (item.identifier !== identifier) continue;

      const completeItemData = {
        ...item.data,
        ...this.buildLinesDataGroup(itemIndex, children),
      };

      result.push(completeItemData);
    }

    if (!result.length && errorOnEmpty) throw errorOnEmpty;

    return (result.length ? result : null) as ArrayGroupSearchResult<T, C>;
  }
}
