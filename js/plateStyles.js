export const plateStyles = {
    none: {
        displayName: 'None',
        position: 'both',
        styleClass: 'hidden',
    },
    regular: {
        displayName: 'Regular',
        isDefault: true,
        supportsLip: true,
        position: 'both',
        styleClass: 'regular',
    },
    square: {
        displayName: 'Square 4x4',
        position: 'rear',
        styleClass: 'square',
    },
    motorbike: {
        displayName: 'Motorbike',
        position: 'both',
        styleClass: 'motorbike',
    },
    aston: {
        displayName: 'Aston Martin',
        position: 'rear',
        styleClass: 'aston',
    },
};

const pickBy = (obj, fn) => Object.fromEntries(Object.entries(obj).filter(([k, v]) => fn(v, k)));

export const frontPlateStyles = pickBy(plateStyles, (style) => style.position === 'front' || style.position === 'both');
export const rearPlateStyles = pickBy(plateStyles, (style) => style.position === 'rear' || style.position === 'both');
