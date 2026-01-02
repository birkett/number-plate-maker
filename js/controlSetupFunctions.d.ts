import { CommonMeta } from './commonStyle';

export type ElementDataFn = (element: HTMLElement, data: CommonMeta) => void;

export const addOptionsToElementFromData: ElementDataFn;
export const removeClassesFromElementFromData: ElementDataFn;
export const triggerInputChange: (input: HTMLInputElement | HTMLSelectElement) => void;
export const inputValidationHandler: (e: InputEvent) => void;
export const textInputHandler: (element: HTMLInputElement) => (event: InputEvent) => void;
export const changeHandler: (targetElement: HTMLElement, styles: CommonMeta, notifyElement?: HTMLInputElement | HTMLSelectElement, addCriteria?: boolean) => (event: InputEvent) => void;
