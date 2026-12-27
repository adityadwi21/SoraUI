import { forwardRef, useEffect, useState } from "react";
import { Check, Copy } from "../../utils/icons";
import { chain } from "../../utils/events";
import { highlightCode } from "../../utils/highlight";
import { createPart, cx } from "../../utils/part";
import { Button } from "../button/button";
import type {
  CodeBlockActionsProps,
  CodeBlockContentProps,
  CodeBlockCopyButtonProps,
  CodeBlockFooterProps,
  CodeBlockHeaderProps,
  CodeBlockLineProps,
  CodeBlockProps,
  CodeBlockTitleProps,
} from "./code-block.types";

export const CodeBlock = createPart<CodeBlockProps, HTMLDivElement>(
  "CodeBlock",
  "div",
  "sora-code-block",
  { variant: "default", size: "default" },
);
export const CodeBlockHeader = createPart<CodeBlockHeaderProps, HTMLDivElement>(
  "CodeBlockHeader",
  "div",
  "sora-code-block__header",
);
export const CodeBlockTitle = createPart<CodeBlockTitleProps, HTMLDivElement>(
  "CodeBlockTitle",
  "div",
  "sora-code-block__title",
);
/** Floats over the code when it is not inside a CodeBlockHeader. */
export const CodeBlockActions = createPart<
  CodeBlockActionsProps,
  HTMLDivElement
>("CodeBlockActions", "div", "sora-code-block__actions");
export const CodeBlockFooter = createPart<CodeBlockFooterProps, HTMLDivElement>(
  "CodeBlockFooter",
  "div",
  "sora-code-block__footer",
);
export const CodeBlockLine = createPart<CodeBlockLineProps, HTMLSpanElement>(
  "CodeBlockLine",
  "span",
  "sora-code-block__line",
  { variant: "default" },
);

export const CodeBlockCopyButton = forwardRef<
  HTMLButtonElement,
  CodeBlockCopyButtonProps
>(({ value, className, onClick, ...props }, ref) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setIsCopied(true);
    } catch {
      // The browser blocks the clipboard, for example without HTTPS
    }
  };

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      aria-label={isCopied ? "Copied" : "Copy code"}
      onClick={chain(onClick, () => void copy())}
      className={cx("sora-code-block__copy", className)}
      {...props}
    >
      {isCopied ? (
        <Check size={14} aria-hidden="true" />
      ) : (
        <Copy size={14} aria-hidden="true" />
      )}
    </Button>
  );
});
CodeBlockCopyButton.displayName = "CodeBlockCopyButton";

export const CodeBlockContent = forwardRef<
  HTMLPreElement,
  CodeBlockContentProps
>(
  (
    {
      language,
      wrap = false,
      lineNumbers = false,
      startLine = 1,
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const lines =
      typeof children !== "string"
        ? undefined
        : language
          ? highlightCode(children, language)
          : children.replace(/\n$/, "").split("\n");

    return (
      <pre
        ref={ref}
        tabIndex={0}
        className={cx(
          "sora-code-block__content",
          wrap && "sora-code-block__content--wrap",
          lineNumbers && "sora-code-block__content--numbered",
          className,
        )}
        style={{ counterReset: `sora-line ${startLine - 1}`, ...style }}
        {...props}
      >
        <code>
          {lines?.map((line, i) => (
            <CodeBlockLine key={i}>{line}</CodeBlockLine>
          )) ?? children}
        </code>
      </pre>
    );
  },
);
CodeBlockContent.displayName = "CodeBlockContent";

export { highlightCode };
