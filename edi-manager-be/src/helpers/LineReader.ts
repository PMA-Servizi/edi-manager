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
  errorOnNotFOund?: Error;
  children?: Record<string, LinesDataGroupChildConfiguration<TMap>>;
};
type ChildResult<
  TMap extends LineDataMap,
  C extends LinesDataGroupChildConfiguration<TMap>,
> = C['multiple'] extends true
  ? TMap[C['identifier']][] | undefined
  : TMap[C['identifier']] | undefined;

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
      if (!childConfig.multiple) {
        childrenData[propertyName] = this.linesData
          .slice(index + 1)
          .find((line) => line.identifier === childConfig.identifier)?.data;
      } else {
        const subset = [];
        for (const item of this.linesData.slice(index + 1)) {
          if (
            childConfig.stopOn &&
            childConfig.stopOn.includes(item.identifier)
          )
            break;
          else if (
            !childConfig.stopOn &&
            item.identifier !== childConfig.identifier
          )
            break;
          if (item.identifier === childConfig.identifier)
            subset.push(item.data);
        }
        childrenData[propertyName] = subset.length ? subset : undefined;
      }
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
        : this.buildLinesDataGroup(itemIndex, children);
    return result as SingleGroupSearchResult<TMap, C>;
  }
}
