import { CommonMeta } from './commonStyle';

export type PlatePosition = 'both' | 'front' | 'rear';

export interface PlateMeta extends CommonMeta {
    readonly position: PlatePosition;
    readonly supportsLip?: boolean;
}

export interface PlateStyle {
    [key: string]: PlateMeta;
}

export const plateStyles: PlateStyle;
export const frontPlateStyles: PlateStyle;
export const rearPlateStyles: PlateStyle;
