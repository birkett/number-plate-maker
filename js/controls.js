import { badgeStyles } from './badgeStyles.js';
import { badgeBackgroundStyles } from './badgeBackgroundStyles.js';
import { borderStyles } from './borderStyles.js';
import { lipStyles } from './lipStyles.js';
import { plateStyles, frontPlateStyles, rearPlateStyles } from './plateStyles.js';
import {
    addOptionsToElementFromData,
    changeHandler,
    flagChangeHandler,
    getElementById,
    inputValidationHandler,
    lipChangeHandler,
    lipStyleChangeHandler,
    panelHandler,
    querySelectorAll,
    randomModeHandler,
    textInputHandler,
    triggerInputChange,
} from './controlSetupFunctions.js';

const frontPlate = getElementById('front-plate');
const rearPlate = getElementById('rear-plate');
const frontPlateBadgeImage = getElementById('front-plate-badge-image');
const rearPlateBadgeImage = getElementById('rear-plate-badge-image');
const frontPlateBadgeText = getElementById('front-plate-badge-text');
const rearPlateBadgeText = getElementById('rear-plate-badge-text');
const frontPlateNumber = getElementById('front-plate-number');
const rearPlateNumber = getElementById('rear-plate-number');
const frontPlateMaker = getElementById('front-plate-maker');
const rearPlateMaker = getElementById('rear-plate-maker');
const frontPlateLip = getElementById('front-plate-lip');
const rearPlateLip = getElementById('rear-plate-lip');

const numberInput = getElementById('input-number');
const makerInput = getElementById('input-maker');
const frontStyleInput = getElementById('input-front-plate-style');
const frontLipStyleInput = getElementById('input-front-plate-lip-style');
const rearStyleInput = getElementById('input-rear-plate-style');
const rearLipStyleInput = getElementById('input-rear-plate-lip-style');
const frontBorderInput = getElementById('input-front-plate-border');
const rearBorderInput = getElementById('input-rear-plate-border');
const frontBadgeInput = getElementById('input-front-plate-badge');
const rearBadgeInput = getElementById('input-rear-plate-badge');
const frontBadgeBackgroundInput = getElementById('input-front-plate-badge-background');
const rearBadgeBackgroundInput = getElementById('input-rear-plate-badge-background');
const frontLippedInput = getElementById('input-front-plate-lipped');
const rearLippedInput = getElementById('input-rear-plate-lipped');
const frontLipTextInput = getElementById('input-front-plate-lip-text');
const rearLipTextInput = getElementById('input-rear-plate-lip-text');
const toggleRandomMode = getElementById('input-toggle-random-mode');

const inputs = querySelectorAll('input, select');
const selects = querySelectorAll('select');
const panels = querySelectorAll('.panel');

addOptionsToElementFromData(frontStyleInput, frontPlateStyles);
addOptionsToElementFromData(rearStyleInput, rearPlateStyles);
addOptionsToElementFromData(frontBorderInput, borderStyles);
addOptionsToElementFromData(rearBorderInput, borderStyles);
addOptionsToElementFromData(frontBadgeInput, badgeStyles);
addOptionsToElementFromData(rearBadgeInput, badgeStyles);
addOptionsToElementFromData(frontBadgeBackgroundInput, badgeBackgroundStyles);
addOptionsToElementFromData(rearBadgeBackgroundInput, badgeBackgroundStyles);
addOptionsToElementFromData(frontLipStyleInput, lipStyles);
addOptionsToElementFromData(rearLipStyleInput, lipStyles);

numberInput.addEventListener('beforeinput', inputValidationHandler);
makerInput.addEventListener('beforeinput', inputValidationHandler);

numberInput.addEventListener('input', textInputHandler(frontPlateNumber));
numberInput.addEventListener('input', textInputHandler(rearPlateNumber));

makerInput.addEventListener('input', textInputHandler(frontPlateMaker));
makerInput.addEventListener('input', textInputHandler(rearPlateMaker));

frontLipTextInput.addEventListener('input', textInputHandler(frontPlateLip));
rearLipTextInput.addEventListener('input', textInputHandler(rearPlateLip));

frontStyleInput.addEventListener('change', changeHandler(frontPlate, plateStyles, [frontLippedInput, frontLipStyleInput]));
rearStyleInput.addEventListener('change', changeHandler(rearPlate, plateStyles, [rearLippedInput, rearLipStyleInput]));

frontBorderInput.addEventListener('change', changeHandler(frontPlate, borderStyles));
rearBorderInput.addEventListener('change', changeHandler(rearPlate, borderStyles));

frontBadgeInput.addEventListener('change', flagChangeHandler(frontPlate, badgeStyles, frontPlateBadgeImage, frontPlateBadgeText));
rearBadgeInput.addEventListener('change', flagChangeHandler(rearPlate, badgeStyles, rearPlateBadgeImage, rearPlateBadgeText));

frontBadgeBackgroundInput.addEventListener('change', changeHandler(frontPlate, badgeBackgroundStyles));
rearBadgeBackgroundInput.addEventListener('change', changeHandler(rearPlate, badgeBackgroundStyles));

frontLippedInput.addEventListener('change', lipChangeHandler(frontPlate, plateStyles, frontStyleInput));
rearLippedInput.addEventListener('change', lipChangeHandler(rearPlate, plateStyles, rearStyleInput));

frontLipStyleInput.addEventListener('change', lipStyleChangeHandler(frontPlate, lipStyles, plateStyles, frontStyleInput));
rearLipStyleInput.addEventListener('change', lipStyleChangeHandler(rearPlate, lipStyles, plateStyles, rearStyleInput));

inputs.forEach((input) => triggerInputChange(input));

panels.forEach((panel) => panel.addEventListener('toggle', panelHandler(panels, panel)));

toggleRandomMode.addEventListener('click', randomModeHandler(inputs, selects));
