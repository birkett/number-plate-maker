import { badgeStyles } from './badgeStyles.js';
import { badgeBackgroundStyles } from './badgeBackgroundStyles.js';
import { borderStyles } from './borderStyles.js';
import { lipStyles } from './lipStyles.js';
import { plateStyles, frontPlateStyles, rearPlateStyles } from './plateStyles.js';
import {
    addOptionsToElementFromData,
    changeHandler,
    inputValidationHandler,
    textInputHandler,
    triggerInputChange,
} from './controlSetupFunctions.js';

const FLAGS_DIRECTORY = '/img/flags/';

const frontPlate = document.getElementById('front-plate');
const rearPlate = document.getElementById('rear-plate');
const frontPlateBadgeImage = document.getElementById('front-plate-badge-image');
const rearPlateBadgeImage = document.getElementById('rear-plate-badge-image');
const frontPlateBadgeText = document.getElementById('front-plate-badge-text');
const rearPlateBadgeText = document.getElementById('rear-plate-badge-text');
const frontPlateNumber = document.getElementById('front-plate-number');
const rearPlateNumber = document.getElementById('rear-plate-number');
const frontPlateMaker = document.getElementById('front-plate-maker');
const rearPlateMaker = document.getElementById('rear-plate-maker');
const frontPlateLip = document.getElementById('front-plate-lip');
const rearPlateLip = document.getElementById('rear-plate-lip');

const numberInput = document.getElementById('input-number');
const makerInput = document.getElementById('input-maker');
const frontStyleInput = document.getElementById('input-front-plate-style');
const frontLipStyleInput = document.getElementById('input-front-plate-lip-style');
const rearStyleInput = document.getElementById('input-rear-plate-style');
const rearLipStyleInput = document.getElementById('input-rear-plate-lip-style');
const frontBorderInput = document.getElementById('input-front-plate-border');
const rearBorderInput = document.getElementById('input-rear-plate-border');
const frontBadgeInput = document.getElementById('input-front-plate-badge');
const rearBadgeInput = document.getElementById('input-rear-plate-badge');
const frontBadgeBackgroundInput = document.getElementById('input-front-plate-badge-background');
const rearBadgeBackgroundInput = document.getElementById('input-rear-plate-badge-background');
const frontLippedInput = document.getElementById('input-front-plate-lipped');
const rearLippedInput = document.getElementById('input-rear-plate-lipped');
const frontLipTextInput = document.getElementById('input-front-plate-lip-text');
const rearLipTextInput = document.getElementById('input-rear-plate-lip-text');

const inputs = document.querySelectorAll('input, select');
const panels = document.querySelectorAll('.panel');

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

frontStyleInput.addEventListener('change', changeHandler(frontPlate, plateStyles, frontLipStyleInput));
rearStyleInput.addEventListener('change', changeHandler(rearPlate, plateStyles, rearLipStyleInput));

frontBorderInput.addEventListener('change', changeHandler(frontPlate, borderStyles));
rearBorderInput.addEventListener('change', changeHandler(rearPlate, borderStyles));

frontBadgeInput.addEventListener('change', changeHandler(frontPlate, badgeStyles));

frontBadgeInput.addEventListener('change', (e) => {
    frontPlateBadgeImage.src = `${FLAGS_DIRECTORY}${badgeStyles[e.target.value]?.fileName}`;
    frontPlateBadgeText.innerText = badgeStyles[e.target.value]?.badgeText;
});

rearBadgeInput.addEventListener('change', changeHandler(rearPlate, badgeStyles));

rearBadgeInput.addEventListener('change', (e) => {
    rearPlateBadgeImage.src = `${FLAGS_DIRECTORY}${badgeStyles[e.target.value]?.fileName}`;
    rearPlateBadgeText.innerText = badgeStyles[e.target.value]?.badgeText;
});

frontBadgeBackgroundInput.addEventListener('change', changeHandler(frontPlate, badgeBackgroundStyles));
rearBadgeBackgroundInput.addEventListener('change', changeHandler(rearPlate, badgeBackgroundStyles));

frontLippedInput.addEventListener('change', (e) => {
    frontPlate.classList.remove('lipped');

    if (e.target.checked && plateStyles[frontStyleInput.value]?.supportsLip) {
        frontPlate.classList.add('lipped');
    }
});

rearLippedInput.addEventListener('change', (e) => {
    rearPlate.classList.remove('lipped');

    if (e.target.checked && plateStyles[rearStyleInput.value]?.supportsLip) {
        rearPlate.classList.add('lipped');
    }
});

frontLipStyleInput.addEventListener('change', changeHandler(frontPlate, lipStyles, undefined, plateStyles[frontStyleInput.value]?.supportsLip));
rearLipStyleInput.addEventListener('change', changeHandler(rearPlate, lipStyles, undefined, plateStyles[rearStyleInput.value]?.supportsLip));

inputs.forEach((input) => triggerInputChange(input));

panels.forEach((panel) => {
    panel.addEventListener('toggle', () => {
        if (panel.open) {
            panels.forEach((other) => {
                if (other !== panel) {
                    other.open = false;
                }
            });
        }
    });
});
