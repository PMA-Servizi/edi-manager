import {
  CompleteLineData,
  LineDataMap,
  LineIdentifier,
} from '@/modules/lines/lines.types.js';

type SingleSearchOptions<TMap extends LineDataMap> = {
  identifier: keyof TMap & LineIdentifier;
  errorOnNotFound?: Error;
};
type SingleSearchResult<
  TMap extends LineDataMap,
  C extends SingleSearchOptions<TMap>,
> = C extends { errorOnNotFound: Error }
  ? TMap[C['identifier']]
  : TMap[C['identifier']] | undefined;

type ArraySearchOptions<TMap extends LineDataMap> = {
  identifier: keyof TMap & LineIdentifier;
  errorOnEmpty?: Error;
};
type ArraySearchResult<
  TMap extends LineDataMap,
  C extends ArraySearchOptions<TMap>,
> = C extends { errorOnEmpty: Error }
  ? TMap[C['identifier']][]
  : TMap[C['identifier']][] | undefined;

type LinesDataGroupChildConfiguration<TMap extends LineDataMap> = {
  identifier: keyof TMap & LineIdentifier;
  multiple: boolean;
  stopOn?: (keyof TMap & LineIdentifier)[];
  children?: Record<string, LinesDataGroupChildConfiguration<TMap>>;
};
type ChildGroupResult<
  TMap extends LineDataMap,
  C extends LinesDataGroupChildConfiguration<TMap>,
> = C extends {
  children: infer Ch extends Record<
    string,
    LinesDataGroupChildConfiguration<TMap>
  >;
}
  ? TMap[C['identifier']] & { [K in keyof Ch]: ChildResult<TMap, Ch[K]> }
  : TMap[C['identifier']];
type ChildResult<
  TMap extends LineDataMap,
  C extends LinesDataGroupChildConfiguration<TMap>,
> = C['multiple'] extends true
  ? ChildGroupResult<TMap, C>[] | undefined
  : ChildGroupResult<TMap, C> | undefined;

type SingleGroupSearchOptions<TMap extends LineDataMap> = {
  identifier: keyof TMap & LineIdentifier;
  errorOnNotFound?: Error;
  children: Record<string, LinesDataGroupChildConfiguration<TMap>>;
};
type SingleGroupSearchResult<
  TMap extends LineDataMap,
  C extends SingleGroupSearchOptions<TMap>,
> = C extends { errorOnNotFound: Error }
  ? TMap[C['identifier']] & {
      [K in keyof C['children']]: ChildResult<TMap, C['children'][K]>;
    }
  : | (TMap[C['identifier']] & {
        [K in keyof C['children']]: ChildResult<TMap, C['children'][K]>;
      })
    | undefined;

type ArrayGroupSearchOptions<TMap extends LineDataMap> = {
  identifier: keyof TMap & LineIdentifier;
  errorOnEmpty?: Error;
  children: Record<string, LinesDataGroupChildConfiguration<TMap>>;
};
type ArrayGroupSearchResult<
  TMap extends LineDataMap,
  C extends ArrayGroupSearchOptions<TMap>,
> = C extends { errorOnEmpty: Error }
  ? (TMap[C['identifier']] & {
      [K in keyof C['children']]: ChildResult<TMap, C['children'][K]>;
    })[]
  : | (TMap[C['identifier']] & {
        [K in keyof C['children']]: ChildResult<TMap, C['children'][K]>;
      })[]
    | undefined;

export class LineReader<TMap extends LineDataMap> {
  constructor(readonly linesData: CompleteLineData<TMap>[]) {}

  getLinesDataItem<C extends SingleSearchOptions<TMap>>({
    identifier,
    errorOnNotFound,
  }: C): SingleSearchResult<TMap, C> {
    const item = this.linesData.find(
      (line) => line.identifier === identifier,
    )?.data;
    if (errorOnNotFound && !item) throw errorOnNotFound;
    return item as SingleSearchResult<TMap, C>;
  }

  getLinesDataArray<C extends ArraySearchOptions<TMap>>({
    identifier,
    errorOnEmpty,
  }: C): ArraySearchResult<TMap, C> {
    const items = this.linesData
      .filter((line) => line.identifier === identifier)
      .map((item) => item.data);
    if (items.length === 0 && errorOnEmpty) throw errorOnEmpty;

    return (items.length ? items : undefined) as ArraySearchResult<TMap, C>;
  }

  private buildLinesDataGroup(
    index: number,
    children: Record<string, LinesDataGroupChildConfiguration<TMap>>,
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
        childrenData[propertyName] = subset.length ? subset : undefined;
    }
    return childrenData;
  }

  getLinesDataGroup<C extends SingleGroupSearchOptions<TMap>>({
    identifier,
    errorOnNotFound,
    children,
  }: C): SingleGroupSearchResult<TMap, C> {
    const itemIndex = this.linesData.findIndex(
      (line) => line.identifier === identifier,
    );
    if (errorOnNotFound && itemIndex === -1) throw errorOnNotFound;
    const result =
      itemIndex === -1
        ? undefined
        : {
            ...this.linesData[itemIndex].data,
            ...this.buildLinesDataGroup(itemIndex, children),
          };
    return result as SingleGroupSearchResult<TMap, C>;
  }

  getLinesDataGroupArray<C extends ArrayGroupSearchOptions<TMap>>({
    identifier,
    errorOnEmpty,
    children,
  }: C): ArrayGroupSearchResult<TMap, C> {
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

    return (result.length ? result : undefined) as ArrayGroupSearchResult<
      TMap,
      C
    >;
  }
}
