export function expect(see: string, fail: string): string {
  return `**You should see:** ${see}

**If this is missing:** ${fail}`;
}
