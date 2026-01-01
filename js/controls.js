const FRONT_PLATE_STYLES = [
    'none',
    'regular',
    'motorbike',
];

const REAR_PLATE_STYLES = [
    'none',
    'regular',
    'square',
    'motorbike',
    'aston',
];

const DEFAULT_STYLE = 'regular';

// Aston is "lipped", but does not support customization - the lip element is used for shaping the plate.
const STYLES_SUPPORTING_LIP = [
    'regular',
];

const LIP_STYLES = [
    'none',
    'black',
    'blue',
    'green',
];

const BORDER_STYLES = [
    'none',
    'inner',
    'outer',
];

const BADGE_BACKGROUNDS = [
    'none',
    'blue',
    'green',
];

// Display name: file name. Badge text is the uppercased file name.
const BADGE_TYPES = {
    'None': 'none',
    'United Kingdom': 'uk',
    'England': 'eng',
    'Scotland': 'sco',
    'Wales': 'wal',
    'European Union': 'eu',
};

const uppercaseWord = (word) => {
    if (!word) {
        return '';
    }

    const [first, ...rest] = word;

    return first.toUpperCase() + rest.join('');
};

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

FRONT_PLATE_STYLES.forEach((style) => {
    frontStyleInput.add(new Option(uppercaseWord(style), style, undefined, style === DEFAULT_STYLE));
});

frontStyleInput.addEventListener('change', () => {
    frontPlate.style.display = 'none';

    if (frontStyleInput.value !== 'none') {
        frontPlate.style.display = 'flex';

        FRONT_PLATE_STYLES.forEach((style) => {
            frontPlate.classList.remove(style);
        });

        frontPlate.classList.add(frontStyleInput.value);
    }

    triggerInputChange(frontLipStyleInput);
});

const rearStyleInput = document.getElementById('input-rear-plate-style');
const rearLipStyleInput = document.getElementById('input-rear-plate-lip-style');

REAR_PLATE_STYLES.forEach((style) => {
    rearStyleInput.add(new Option(uppercaseWord(style), style, undefined, style === DEFAULT_STYLE));
});

rearStyleInput.addEventListener('change', () => {
    rearPlate.style.display = 'none';

    if (rearStyleInput.value !== 'none') {
        rearPlate.style.display = 'flex';

        REAR_PLATE_STYLES.forEach((style) => {
            rearPlate.classList.remove(style);
        });

        rearPlate.classList.add(rearStyleInput.value);
    }

    triggerInputChange(rearLipStyleInput);
});

const frontBorderInput = document.getElementById('input-front-plate-border');
const rearBorderInput = document.getElementById('input-rear-plate-border');

BORDER_STYLES.forEach((style) => {
    frontBorderInput.add(new Option(uppercaseWord(style), style));
    rearBorderInput.add(new Option(uppercaseWord(style), style));
});

frontBorderInput.addEventListener('change', () => {
    BORDER_STYLES.forEach((style) => {
        frontPlate.classList.remove(style + '-border');
    });

    frontPlate.classList.add(frontBorderInput.value + '-border');
});

rearBorderInput.addEventListener('change', () => {
    BORDER_STYLES.forEach((style) => {
        rearPlate.classList.remove(style + '-border');
    });

    rearPlate.classList.add(rearBorderInput.value + '-border');
});

const frontBadgeInput = document.getElementById('input-front-plate-badge');
const rearBadgeInput = document.getElementById('input-rear-plate-badge');

Object.keys(BADGE_TYPES).forEach((type) => {
    frontBadgeInput.add(new Option(type, BADGE_TYPES[type]));
    rearBadgeInput.add(new Option(type, BADGE_TYPES[type]));
});

frontBadgeInput.addEventListener('change', () => {
    frontPlateBadge.style.display = 'none';

    if (frontBadgeInput.value !== 'none') {
        frontPlateBadge.style.display = 'flex';

        const img = frontPlateBadge.querySelector('img');

        img.src = 'img/flags/' + frontBadgeInput.value + '.svg';

        const span = frontPlateBadge.querySelector('span');

        span.innerText = frontBadgeInput.value;
    }
});

rearBadgeInput.addEventListener('change', () => {
    rearPlateBadge.style.display = 'none';

    if (rearBadgeInput.value !== 'none') {
        rearPlateBadge.style.display = 'flex';

        const img = rearPlateBadge.querySelector('img');

        img.src = 'img/flags/' + rearBadgeInput.value + '.svg';

        const span = rearPlateBadge.querySelector('span');

        span.innerText = rearBadgeInput.value;
    }
});

const frontBadgeBackgroundInput = document.getElementById('input-front-plate-badge-background');
const rearBadgeBackgroundInput = document.getElementById('input-rear-plate-badge-background');

BADGE_BACKGROUNDS.forEach((background) => {
    frontBadgeBackgroundInput.add(new Option(uppercaseWord(background), background));
    rearBadgeBackgroundInput.add(new Option(uppercaseWord(background), background));
});

frontBadgeBackgroundInput.addEventListener('change', () => {
    BADGE_BACKGROUNDS.forEach((background) => {
        frontPlate.classList.remove(background + '-badge');
    });

    frontPlate.classList.add(frontBadgeBackgroundInput.value + '-badge');
});

rearBadgeBackgroundInput.addEventListener('change', () => {
    BADGE_BACKGROUNDS.forEach((background) => {
        rearPlate.classList.remove(background + '-badge');
    });

    rearPlate.classList.add(rearBadgeBackgroundInput.value + '-badge');
});

const frontLippedInput = document.getElementById('input-front-plate-lipped');
const rearLippedInput = document.getElementById('input-rear-plate-lipped');

frontLippedInput.addEventListener('change', (e) => {
    frontPlate.classList.remove('lipped');

    if (e.target.checked && STYLES_SUPPORTING_LIP.includes(frontStyleInput.value)) {
        frontPlate.classList.add('lipped');
    }
});

rearLippedInput.addEventListener('change', (e) => {
    rearPlate.classList.remove('lipped');

    if (e.target.checked && STYLES_SUPPORTING_LIP.includes(rearStyleInput.value)) {
        rearPlate.classList.add('lipped');
    }
});

LIP_STYLES.forEach((style) => {
    frontLipStyleInput.add(new Option(uppercaseWord(style), style));
    rearLipStyleInput.add(new Option(uppercaseWord(style), style));
});

frontLipStyleInput.addEventListener('change', () => {
    LIP_STYLES.forEach((style) => {
        frontPlate.classList.remove(style + '-lip');
    });

    if (STYLES_SUPPORTING_LIP.includes(frontStyleInput.value)) {
        frontPlate.classList.add(frontLipStyleInput.value + '-lip');
    }
});

rearLipStyleInput.addEventListener('change', () => {
    LIP_STYLES.forEach((style) => {
        rearPlate.classList.remove(style + '-lip');
    });

    if (STYLES_SUPPORTING_LIP.includes(rearStyleInput.value)) {
        rearPlate.classList.add(rearLipStyleInput.value + '-lip');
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
