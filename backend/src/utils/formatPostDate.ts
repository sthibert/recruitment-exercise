export function formatPostDate(date: Date): string {
    // Returns a formatted date string, e.g. 'June 9, 2025'
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}
