export const getSelectOptions = (destination='') => {
    const destinations = ['Moon', 'Mars', 'Earth Orbit', 'Jupiter', 'Deep Space'];

    const destinationOptions = destinations.map(dest => ({
        value: dest,
        selected: destination === dest ? 'selected' : '',
    }));
    return destinationOptions;
};