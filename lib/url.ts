/** "https://www.example.com/" -> "example.com" */
export const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, '');
