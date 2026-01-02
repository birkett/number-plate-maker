import { badgeStyles } from './badgeStyles.js';
import { badgeBackgroundStyles } from './badgeBackgroundStyles.js';
import { borderStyles } from './borderStyles.js';
import { lipStyles } from './lipStyles.js';
import { plateStyles, frontPlateStyles, rearPlateStyles } from './plateStyles.js';

const triggerInputChange = (input) => {
    const event = new Event('change', { bubbles: true });

    input.dispatchEvent(event);
};

const frontPlate = document.getElementById('front-plate');
const rearPlate = document.getElementById('rear-plate');
const frontPlateBadge = document.getElementById('front-plate-badge');
const rearPlateBadge = document.getElementById('rear-plate-badge');

const numberInput = document.getElementById('input-number');

numberInput.addEventListener('input', (e) => {
    const frontPlateNumber = document.getElementById('front-plate-number');
    const rearPlateNumber = document.getElementById('rear-plate-number');

    frontPlateNumber.textContent = e.target.value;
    rearPlateNumber.textContent = e.target.value;
});

const makerInput = document.getElementById('input-maker');

makerInput.addEventListener('input', (e) => {
    const frontPlateMaker = document.getElementById('front-plate-maker');
    const rearPlateMaker = document.getElementById('rear-plate-maker');

    frontPlateMaker.textContent = e.target.value;
    rearPlateMaker.textContent = e.target.value;
});

const validationHandler = (e) => {
    if (e.inputType.startsWith('delete')) {
        return;
    }

    const next =
        e.target.value.slice(0, e.target.selectionStart) +
        (e.data ?? '') +
        e.target.value.slice(e.target.selectionEnd);

    const regex = new RegExp(`^${e.target.pattern}$`);

    if (!regex.test(next) || next.length > e.target.maxLength) {
        e.preventDefault();
    }
};

numberInput.addEventListener('beforeinput', validationHandler);
makerInput.addEventListener('beforeinput', validationHandler);

const frontStyleInput = document.getElementById('input-front-plate-style');
const frontLipStyleInput = document.getElementById('input-front-plate-lip-style');

for (const [name, style] of Object.entries(frontPlateStyles)) {
    frontStyleInput.add(new Option(style.displayName, name, undefined, style.isDefault));
}

frontStyleInput.addEventListener('change', () => {
    frontPlate.style.display = 'none';

    if (frontStyleInput.value !== 'none') {
        frontPlate.style.display = 'flex';

        Object.values(plateStyles).forEach(({ styleClass }) => {
            frontPlate.classList.remove(styleClass);
        });

        frontPlate.classList.add(plateStyles[frontStyleInput.value]?.styleClass);
    }

    triggerInputChange(frontLipStyleInput);
});

const rearStyleInput = document.getElementById('input-rear-plate-style');
const rearLipStyleInput = document.getElementById('input-rear-plate-lip-style');

for (const [name, style] of Object.entries(rearPlateStyles)) {
    rearStyleInput.add(new Option(style.displayName, name, undefined, style.isDefault));
}

rearStyleInput.addEventListener('change', () => {
    rearPlate.style.display = 'none';

    if (rearStyleInput.value !== 'none') {
        rearPlate.style.display = 'flex';

        Object.values(plateStyles).forEach(({ styleClass }) => {
            rearPlate.classList.remove(styleClass);
        });

        rearPlate.classList.add(plateStyles[rearStyleInput.value]?.styleClass);
    }

    triggerInputChange(rearLipStyleInput);
});

const frontBorderInput = document.getElementById('input-front-plate-border');
const rearBorderInput = document.getElementById('input-rear-plate-border');

for (const [name, { displayName, isDefault }] of Object.entries(borderStyles)) {
    frontBorderInput.add(new Option(displayName, name, undefined, isDefault));
    rearBorderInput.add(new Option(displayName, name, undefined, isDefault));
}

frontBorderInput.addEventListener('change', () => {
    Object.values(borderStyles).forEach(({ styleClass }) => {
        frontPlate.classList.remove(styleClass);
    });

    frontPlate.classList.add(borderStyles[frontBorderInput.value]?.styleClass);
});

rearBorderInput.addEventListener('change', () => {
    Object.values(borderStyles).forEach(({ styleClass }) => {
        rearPlate.classList.remove(styleClass);
    });

    rearPlate.classList.add(borderStyles[rearBorderInput.value]?.styleClass);
});

const frontBadgeInput = document.getElementById('input-front-plate-badge');
const rearBadgeInput = document.getElementById('input-rear-plate-badge');

for (const [name, { displayName, isDefault }] of Object.entries(badgeStyles)) {
    frontBadgeInput.add(new Option(displayName, name, undefined, isDefault));
    rearBadgeInput.add(new Option(displayName, name, undefined, isDefault));
}

frontBadgeInput.addEventListener('change', () => {
    Object.values(badgeStyles).forEach(({ styleClass }) => {
        frontPlate.classList.remove(styleClass);
    });

    frontPlate.classList.add(badgeStyles[frontBadgeInput.value]?.styleClass);

    const img = frontPlateBadge.querySelector('img');

    img.src = 'img/flags/' + badgeStyles[frontBadgeInput.value]?.fileName;

    const span = frontPlateBadge.querySelector('span');

    span.innerText = badgeStyles[frontBadgeInput.value]?.badgeText;
});

rearBadgeInput.addEventListener('change', () => {
    Object.values(badgeStyles).forEach(({ styleClass }) => {
        rearPlate.classList.remove(styleClass);
    });

    rearPlate.classList.add(badgeStyles[rearBadgeInput.value]?.styleClass);

    const img = rearPlateBadge.querySelector('img');

    img.src = 'img/flags/' + badgeStyles[rearBadgeInput.value]?.fileName;

    const span = rearPlateBadge.querySelector('span');

    span.innerText = badgeStyles[rearBadgeInput.value]?.badgeText;
});

const frontBadgeBackgroundInput = document.getElementById('input-front-plate-badge-background');
const rearBadgeBackgroundInput = document.getElementById('input-rear-plate-badge-background');

for (const [name, { displayName, isDefault }] of Object.entries(badgeBackgroundStyles)) {
    frontBadgeBackgroundInput.add(new Option(displayName, name, undefined, isDefault));
    rearBadgeBackgroundInput.add(new Option(displayName, name, undefined, isDefault));
}

frontBadgeBackgroundInput.addEventListener('change', () => {
    Object.values(badgeBackgroundStyles).forEach(({ styleClass }) => {
        frontPlate.classList.remove(styleClass);
    });

    frontPlate.classList.add(badgeBackgroundStyles[frontBadgeBackgroundInput.value]?.styleClass);
});

rearBadgeBackgroundInput.addEventListener('change', () => {
    Object.values(badgeBackgroundStyles).forEach(({ styleClass }) => {
        rearPlate.classList.remove(styleClass);
    });

    rearPlate.classList.add(badgeBackgroundStyles[rearBadgeBackgroundInput.value]?.styleClass);
});

const frontLippedInput = document.getElementById('input-front-plate-lipped');
const rearLippedInput = document.getElementById('input-rear-plate-lipped');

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

for (const [name, { displayName, isDefault }] of Object.entries(lipStyles)) {
    frontLipStyleInput.add(new Option(displayName, name, undefined, isDefault));
    rearLipStyleInput.add(new Option(displayName, name, undefined, isDefault));
}

frontLipStyleInput.addEventListener('change', () => {
    Object.values(lipStyles).forEach(({ styleClass }) => {
        frontPlate.classList.remove(styleClass);
    });

    if (plateStyles[frontStyleInput.value]?.supportsLip) {
        frontPlate.classList.add(lipStyles[frontLipStyleInput.value]?.styleClass);
    }
});

rearLipStyleInput.addEventListener('change', () => {
    Object.values(lipStyles).forEach(({ styleClass }) => {
        rearPlate.classList.remove(styleClass);
    });

    if (plateStyles[rearStyleInput.value]?.supportsLip) {
        rearPlate.classList.add(lipStyles[rearLipStyleInput.value]?.styleClass);
    }
});

const frontLipTextInput = document.getElementById('input-front-plate-lip-text');
const rearLipTextInput = document.getElementById('input-rear-plate-lip-text');

frontLipTextInput.addEventListener('input', (e) => {
    const lip = document.getElementById('front-plate-lip');

    lip.textContent = e.target.value;
});

rearLipTextInput.addEventListener('input', (e) => {
    const lip = document.getElementById('rear-plate-lip');

    lip.textContent = e.target.value;
});

const inputs = document.querySelectorAll('input, select');

inputs.forEach((input) => triggerInputChange(input));

const panels = document.querySelectorAll('.panel');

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
