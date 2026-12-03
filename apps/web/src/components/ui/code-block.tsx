import type { CSSProperties } from "react";
import type { CodeLanguage } from "@/content/docs/content";
import { CopyButton } from "./copy-button";

/* ------------------------------------------------------------------ */
/* Token palette                                                       */
/* ------------------------------------------------------------------ */

export type TokenRole =
  | "txt"
  | "key"
  | "str"
  | "num"
  | "com"
  | "kw"
  | "fn"
  | "punc"
  | "ok"
  | "warn"
  | "info";

export type Token = [text: string, role?: TokenRole] | string;

export const roleClass: Record<TokenRole, string> = {
  txt: "text-code-text",
  key: "text-highlight",
  str: "text-ok",
  num: "text-accent",
  com: "text-comment",
  kw: "text-accent",
  fn: "text-highlight",
  punc: "text-[#6E7C94]",
  ok: "text-ok",
  warn: "text-warn",
  info: "text-highlight",
};

export function tokensToText(lines: Token[][]): string {
  return lines
    .map((line) =>
      line
        .map((token) => (Array.isArray(token) ? token[0] : token))
        .join(""),
    )
    .join("\n");
}

/* ------------------------------------------------------------------ */
/* Highlighting (docs + features)                                      */
/* ------------------------------------------------------------------ */

const KEYWORDS =
  /\b(?:const|let|var|await|async|new|import|from|export|function|return|if|else|for|of|in|type|interface|class|throw|try|catch|def|print|package|func|nil|True|False|None)\b/;

export function highlightCode(code: string, language: CodeLanguage): Token[][] {
  const isShell = language === "bash";
  const commentRe = isShell ? /^#.*/ : /\/\/.*/;
  const stringRe = /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`/;

  const rules: { re: RegExp; role: TokenRole | "flag" }[] = [
    { re: commentRe, role: "com" },
    { re: stringRe, role: "str" },
    ...(isShell ? [{ re: /(?:^|\s)--?[\w-]+/, role: "flag" as const }] : []),
    { re: KEYWORDS, role: "kw" },
    { re: /\b\d+(?:\.\d+)?\b/, role: "num" },
    { re: /\b[A-Za-z_$][\w$]*(?=\s*\()/, role: "fn" },
  ];

  return code.split("\n").map((line) => {
    const tokens: Token[] = [];
    let rest = line;

    if (isShell && rest.startsWith("$ ")) {
      tokens.push(["$ ", "com"]);
      rest = rest.slice(2);
    }

    let buffer = "";
    while (rest.length > 0) {
      let matched = false;
      for (const rule of rules) {
        const m = rule.re.exec(rest);
        if (!m || m.index !== 0) continue;
        const text = m[0];
        if (buffer) {
          tokens.push([buffer, "txt"]);
          buffer = "";
        }
        if (rule.role === "flag") {
          const lead = text.startsWith(" ") ? " " : "";
          if (lead) tokens.push([lead, "txt"]);
          tokens.push([text.trimStart(), "info"]);
        } else if (
          rule.role === "str" &&
          (language === "json" || language === "ts" || language === "js") &&
          /^\s*:/.test(rest.slice(text.length))
        ) {
          tokens.push([text, "key"]);
        } else {
          tokens.push([text, rule.role]);
        }
        rest = rest.slice(text.length);
        matched = true;
        break;
      }
      if (!matched) {
        const ch = rest[0];
        if (/[{}[\](),;:=><]/.test(ch)) {
          if (buffer) {
            tokens.push([buffer, "txt"]);
            buffer = "";
          }
          tokens.push([ch, "punc"]);
        } else {
          buffer += ch;
        }
        rest = rest.slice(1);
      }
    }
    if (buffer) tokens.push([buffer, "txt"]);
    return tokens;
  });
}

/* ------------------------------------------------------------------ */
/* Shared surface                                                      */
/* ------------------------------------------------------------------ */

function Line({ tokens, index }: { tokens: Token[]; index: number }) {
  return (
    <span
      className="code-line block whitespace-pre"
      style={{ "--line": index } as CSSProperties}
    >
      {tokens.map((token, j) => {
        const [text, role] = Array.isArray(token) ? token : [token];
        return (
          <span key={j} className={roleClass[(role ?? "txt") as TokenRole]}>
            {text}
          </span>
        );
      })}
      {tokens.length === 0 ? " " : null}
    </span>
  );
}

function CodeSurface({
  lines,
  title,
  copyText,
  copyVisibility,
  lineNumbers = false,
  ariaLabel,
  className = "",
}: {
  lines: Token[][];
  title?: string;
  copyText: string;
  copyVisibility: "always" | "hover";
  lineNumbers?: boolean;
  ariaLabel: string;
  className?: string;
}) {
  const hoverCopy =
    copyVisibility === "hover"
      ? "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100"
      : "";

  return (
    <div className={`group overflow-hidden rounded-lg border border-line bg-code ${className}`}>
      <div className="flex items-center gap-2.5 border-b border-line/60 px-4 py-2">
        <span className="h-1.5 w-1.5 shrink-0 bg-line-strong" aria-hidden />
        <span className="truncate font-mono text-[11px] text-muted">{title ?? ariaLabel}</span>
        <CopyButton text={copyText} className={hoverCopy} />
      </div>
      <div className="flex">
        {lineNumbers ? (
          <ol
            aria-hidden
            className="select-none border-r border-line/50 py-3.5 pl-4 pr-2.5 text-right font-mono text-[13px] leading-6 text-muted/40"
          >
            {lines.map((_, i) => (
              <li key={i}>{i + 1}</li>
            ))}
          </ol>
        ) : null}
        <pre
          className="scroll-slim min-w-0 flex-1 overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-6"
          tabIndex={0}
          aria-label={ariaLabel}
        >
          <code>
            {lines.map((tokens, i) => (
              <Line key={i} tokens={tokens} index={i} />
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

/** Documentation code sample: raw source + language-aware highlighting. */
export function CodeBlock({
  code,
  language,
  title,
  lineNumbers = false,
}: {
  code: string;
  language: CodeLanguage;
  title?: string;
  lineNumbers?: boolean;
}) {
  return (
    <CodeSurface
      lines={highlightCode(code, language)}
      title={title ?? language}
      copyText={code}
      copyVisibility="hover"
      lineNumbers={lineNumbers}
      ariaLabel={`${language} code sample`}
    />
  );
}

/** Hand-highlighted sample used on the marketing route. */
export function TokenCode({
  lines,
  title,
  copyText,
  className = "",
}: {
  lines: Token[][];
  title: string;
  copyText?: string;
  className?: string;
}) {
  return (
    <CodeSurface
      lines={lines}
      title={title}
      copyText={copyText ?? tokensToText(lines)}
      copyVisibility="always"
      ariaLabel={`${title} code sample`}
      className={className}
    />
  );
}
