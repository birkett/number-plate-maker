import { CommonMeta } from './commonStyle';
import { PlateMeta } from './plateStyles';
import { BadgeMeta } from './badgeStyles';
import { LipMeta } from './lipStyles';

export type ElementDataFn = (element: HTMLElement, data: CommonMeta) => void;
export type InputEventFn = (event: InputEvent) => void;
export type InputOrSelectElement = HTMLInputElement | HTMLSelectElement;
export type VoidFn = () => void;

export const getElementById: (id: string) => HTMLElement;
export const querySelectorAll: (selectors: string) => NodeListOf<HTMLElement>;
export const addOptionsToElementFromData: ElementDataFn;
export const removeClassesFromElementFromData: ElementDataFn;
export const triggerInputChange: (input: InputOrSelectElement) => void;
export const inputValidationHandler: InputEventFn;
export const textInputHandler: (element: HTMLInputElement) => InputEventFn;
export const changeHandler: (element: HTMLElement, data: CommonMeta, notifyElement?: InputOrSelectElement[], addCriteria?: boolean) => InputEventFn;
export const lipStyleChangeHandler: (element: HTMLElement, data: LipMeta, plateStyleData: PlateMeta, plateStyleElement: HTMLSelectElement) => InputEventFn;
export const lipChangeHandler: (element: HTMLElement, plateStyleData: PlateMeta, plateStyleElement: HTMLSelectElement) => InputEventFn;
export const flagChangeHandler: (element: HTMLElement, data: BadgeMeta, imageElement: HTMLImageElement, textElement: HTMLSpanElement) => InputEventFn;
export const panelHandler: (allPanels: NodeListOf<HTMLDetailsElement>, currentPanel: HTMLDetailsElement) => VoidFn;
export const randomModeHandler: (inputs: NodeListOf<InputOrSelectElement>, selects: NodeListOf<HTMLSelectElement>) => VoidFn;
