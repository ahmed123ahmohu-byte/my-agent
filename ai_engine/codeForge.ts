export function generateLargeProjectSnippet(language: string): string {
  const header = `// Goblin Generated ${language} Mega Project\n`;
  const lines: string[] = [header];

  for (let i = 1; i <= 2200; i += 1) {
    lines.push(`// module ${i}: clean architecture component in ${language}`);
    lines.push(`function component_${i}() { return 'Layer ${i} ready'; }`);
  }

  return lines.join('\n');
}
