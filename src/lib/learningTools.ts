export const encodeCode = (code: string) => btoa(unescape(encodeURIComponent(code))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const playgroundLink = (language: string, code: string) => `/playground?lang=${language}&code=${encodeCode(code)}`;
export const utcDay = (date = new Date()) => date.toISOString().slice(0, 10);
export const challengeIndex = (date: Date, count: number) => ((Math.floor(date.getTime() / 86400000) % count) + count) % count;
export const outputMatches = (actual: string, expected: string) => actual.replace(/\r/g, '').trim() === expected.replace(/\r/g, '').trim();
export const projectFinished = (steps: number[], count: number, solution: string) => count > 0 && Array.from({ length: count }, (_, i) => i).every(i => steps.includes(i)) && solution.trim().length > 0;
export const focusMinutes = (seconds: number) => Math.floor(Math.max(0, seconds) / 60);
export const errorContext = (language: string, code: string, output: string) => `Language: ${language}\nCurrent code:\n${code.slice(0, 40000)}\nActual output or error:\n${output.slice(0, 20000)}\nExplain the cause in plain language. Point to the relevant code, offer a minimal correction, and give one small practice task. If no error appears, explain the behavior and ask what the learner expected. Do not pretend you ran the code.`;
