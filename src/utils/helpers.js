export const getInstructorSlug = (name, id) => {
    if (!name) return `instructor-${id}`;
    // Lowercase, replace spaces with dashes, remove special chars
    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    return `${slug}-${id}`;
};