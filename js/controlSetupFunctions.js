export const getElementById = (id) => {
    const element = document.getElementById(id);

    if (!element) {
        throw new Error(`Could not find element by ID ${id}`);
    }

    return element;
};

export const querySelectorAll = (selectors) => {
    const elements = document.querySelectorAll(selectors);

    if (!elements.length) {
        throw new Error(`No elements found for selector ${selectors}`);
    }

    return elements;
};

export const addOptionsToElementFromData = (element, data) => {
    for (const [name, style] of Object.entries(data)) {
        element.add(new Option(style.displayName, name, undefined, style.isDefault));
    }
};

const removeClassesFromElementFromData = (element, data) => {
    for (const [_name, style] of Object.entries(data)) {
        element.classList.remove(style.styleClass);
    }
};

export const triggerInputChange = (input) => {
    const event = new Event('change', { bubbles: true });

    input.dispatchEvent(event);
};

export const inputValidationHandler = (event) => {
    if (event.inputType.startsWith('delete')) {
        return;
    }

    const next =
        event.target.value.slice(0, event.target.selectionStart) +
        (event.data ?? '') +
        event.target.value.slice(event.target.selectionEnd);

    const regex = new RegExp(`^${event.target.pattern}$`);

    if (!regex.test(next) || next.length > event.target.maxLength) {
        event.preventDefault();
    }
};

export const textInputHandler = (element) => (event) => {
    element.textContent = event.target.value;
};

export const changeHandler = (element, data, notifyElements = undefined, addCriteria) => (event) => {
    removeClassesFromElementFromData(element, data);

    if (addCriteria !== false) {
        element.classList.add(data[event.target.value]?.styleClass);
    }

    if (notifyElements) {
        notifyElements.forEach((element) => triggerInputChange(element));
    }
};

export const lipStyleChangeHandler = (element, data, plateStyleData, plateStyleElement) => (event) => {
    removeClassesFromElementFromData(element, data);

    if (plateStyleData[plateStyleElement.value]?.supportsLip) {
        element.classList.add(data[event.target.value]?.styleClass);
    }
};

export const lipChangeHandler = (element, data, plateStyleElement) => (event) => {
    const LIPPED_CLASS = 'lipped';

    element.classList.remove(LIPPED_CLASS);

    if (event.target.checked && data[plateStyleElement.value]?.supportsLip) {
        element.classList.add(LIPPED_CLASS);
    }
};

export const flagChangeHandler = (element, data, imageElement, textElement) => (event) => {
    const FLAGS_DIRECTORY = '/img/flags/';

    changeHandler(element, data)(event);

    imageElement.src = `${FLAGS_DIRECTORY}${data[event.target.value]?.fileName}`;
    textElement.innerText = data[event.target.value]?.badgeText;
};

export const panelHandler = (allPanels, currentPanel) => () => {
    if (currentPanel.open) {
        allPanels.forEach((other) => {
            if (other !== currentPanel) {
                other.open = false;
            }
        });
    }
};

let randomModeInterval = undefined;

export const randomModeHandler = (inputs, selects) => () => {
    const changeInputs = () => {
        const randomInput = inputs[Math.floor(Math.random() * selects.length)];

        if (randomInput.options) {
            randomInput.value = randomInput.options[Math.floor(Math.random() * randomInput.options.length)].value;

            triggerInputChange(randomInput);
        } else {
            randomInput.click();
        }
    };

    if (randomModeInterval) {
        clearInterval(randomModeInterval);
        randomModeInterval = undefined;
    } else {
        randomModeInterval = setInterval(changeInputs, 1000);
    }
};
