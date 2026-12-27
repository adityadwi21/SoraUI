import { createElement, type ReactNode } from "react";

export type CodeLanguage = "tsx" | "json" | "css" | "html" | "bash";

const STRING = `"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'`;

/** Named groups become token classes. The first group that matches wins. */
const GRAMMARS: Record<CodeLanguage, string> = {
  tsx: `(?<comment>\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)|(?<string>${STRING}|\`(?:\\\\.|[^\`\\\\])*\`)|(?<keyword>\\b(?:as|async|await|break|case|catch|class|const|continue|default|do|else|export|extends|false|finally|for|from|function|if|import|in|interface|let|new|null|of|return|switch|this|throw|true|try|type|typeof|undefined|var|while|yield)\\b)|(?<number>\\b\\d[\\d._]*\\b)|(?<name>(?<=<\\/?)[A-Za-z][\\w.]*|\\b\\w+(?=\\())`,
  json: `(?<name>"(?:\\\\.|[^"\\\\])*"(?=\\s*:))|(?<string>"(?:\\\\.|[^"\\\\])*")|(?<keyword>\\b(?:true|false|null)\\b)|(?<number>-?\\b\\d[\\d.eE+-]*\\b)`,
  css: `(?<comment>\\/\\*[\\s\\S]*?\\*\\/)|(?<string>${STRING})|(?<keyword>@[\\w-]+)|(?<name>[\\w-]+(?=\\s*:\\s))|(?<number>#[\\da-fA-F]{3,8}\\b|\\b\\d[\\d.]*(?:%|[a-z]+)?)`,
  html: `(?<comment><!--[\\s\\S]*?-->)|(?<string>${STRING})|(?<name>(?<=<\\/?)[\\w-]+)|(?<keyword>\\b[\\w-]+(?==))`,
  bash: `(?<comment>(?<=^|\\s)#[^\\n]*)|(?<string>${STRING})|(?<keyword>(?<=\\s)--?[\\w-]+)|(?<number>\\$\\w+)|(?<name>(?<=^|\\n|&& |\\| )[\\w./-]+)`,
};

/**
 * Colors code with one regular expression per language, which is enough for
 * short examples. Returns one node per line, for CodeBlockLine.
 */
export function highlightCode(code: string, language: CodeLanguage) {
  const lines: ReactNode[][] = [[]];
  let key = 0;
  const push = (text: string, kind?: string) => {
    text.split("\n").forEach((part, i) => {
      if (i > 0) lines.push([]);
      if (!part) return;
      lines[lines.length - 1]!.push(
        kind
          ? createElement(
              "span",
              { key: key++, className: `sora-code-block__${kind}` },
              part,
            )
          : part,
      );
    });
  };

  const source = code.replace(/\n$/, "");
  let end = 0;
  for (const match of source.matchAll(new RegExp(GRAMMARS[language], "g"))) {
    push(source.slice(end, match.index));
    const kind = Object.entries(match.groups!).find(([, text]) => text)?.[0];
    push(match[0], kind);
    end = match.index! + match[0].length;
  }
  push(source.slice(end));
  return lines;
}
