export const addOptionsToElementFromData = (element, data) => {
    for (const [name, style] of Object.entries(data)) {
        element.add(new Option(style.displayName, name, undefined, style.isDefault));
    }
};

const removeClassesFromElementFromData = (element, data) => {
    Object.values(data).forEach((datum) => {
        element.classList.remove(datum.styleClass);
    });
};

export const triggerInputChange = (input) => {
    const event = new Event('change', { bubbles: true });

    input.dispatchEvent(event);
};

export const inputValidationHandler = (e) => {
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

export const textInputHandler = (element) => (event) => {
    element.textContent = event.target.value;
};

export const changeHandler = (targetElement, styles, notifyElement = undefined, addCriteria = true) => (event) => {
    removeClassesFromElementFromData(targetElement, styles);

    if (addCriteria) {
        targetElement.classList.add(styles[event.target.value]?.styleClass);
    }

    if (notifyElement) {
        triggerInputChange(notifyElement);
    }
};
