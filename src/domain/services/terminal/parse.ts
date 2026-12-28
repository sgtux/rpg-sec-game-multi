export type Parsed = { stages: string[][] } | { error: string };

/** Separa a linha em palavras e em etapas ligadas por `|`, respeitando aspas. */
export function parseLine(line: string): Parsed {
  const stages: string[][] = [[]];
  let word: string | null = null;
  let quote: string | null = null;
  const endWord = () => {
    if (word !== null) stages.at(-1)!.push(word);
    word = null;
  };

  for (const char of line) {
    if (quote) {
      if (char === quote) quote = null;
      else word = (word ?? '') + char;
    } else if (char === '"' || char === "'") {
      quote = char;
      word ??= '';
    } else if (/\s/.test(char)) endWord();
    else if (char === '|') {
      endWord();
      stages.push([]);
    } else if (/[;&<>$`]/.test(char)) {
      return { error: `bash: "${char}" não está disponível neste terminal (use um comando por linha, ou "|")` };
    } else word = (word ?? '') + char;
  }
  if (quote) return { error: 'bash: faltou fechar as aspas' };
  endWord();
  if (stages.length > 1 && stages.some((stage) => !stage.length)) {
    return { error: "bash: syntax error near unexpected token `|'" };
  }
  return { stages };
}
