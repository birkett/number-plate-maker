import { CommonMeta } from './commonStyle';

export interface BadgeMeta extends CommonMeta {
    readonly badgeText: string;
    readonly fileName: string;
}

export const badgeStyles: {
    [key: string]: BadgeMeta;
};
