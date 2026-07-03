"use client";

import React from "react";

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Simple markdown block parser
  const parseBlocks = (text: string) => {
    const lines = text.split("\n");
    const blocks: React.ReactNode[] = [];
    let currentList: React.ReactNode[] = [];
    let isOrderedList = false;
    let listKey = 0;
    
    let isCodeBlock = false;
    let codeContent: string[] = [];
    let codeLanguage = "";
    
    let isTable = false;
    let tableHeaders: string[] = [];
    let tableRows: string[][] = [];

    const flushList = () => {
      if (currentList.length > 0) {
        const key = `list-${listKey++}`;
        if (isOrderedList) {
          blocks.push(<ol key={key} className="list-decimal list-inside pl-4 my-4 space-y-2 text-sm text-text-muted leading-relaxed">{[...currentList]}</ol>);
        } else {
          blocks.push(<ul key={key} className="list-disc list-inside pl-4 my-4 space-y-2 text-sm text-text-muted leading-relaxed">{[...currentList]}</ul>);
        }
        currentList = [];
      }
    };

    const flushCode = () => {
      if (codeContent.length > 0) {
        const codeText = codeContent.join("\n");
        const key = `code-${listKey++}`;
        blocks.push(
          <div key={key} className="my-6 rounded-xl border border-border-custom bg-slate-900 overflow-hidden font-mono text-xs text-slate-200 shadow-inner">
            {codeLanguage && (
              <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400 flex items-center justify-between">
                <span>{codeLanguage}</span>
                <span className="text-[9px] font-sans lowercase text-slate-500">syntax highlighted</span>
              </div>
            )}
            <pre className="p-4 overflow-x-auto leading-relaxed">
              <code>{codeText}</code>
            </pre>
          </div>
        );
        codeContent = [];
        isCodeBlock = false;
      }
    };

    const flushTable = () => {
      if (tableHeaders.length > 0 || tableRows.length > 0) {
        const key = `table-${listKey++}`;
        blocks.push(
          <div key={key} className="overflow-x-auto my-6 border border-border-custom rounded-xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-bg-card border-b border-border-custom">
                  {tableHeaders.map((h, idx) => (
                    <th key={idx} className="p-3 font-bold text-text-main">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, rowIdx) => (
                  <tr key={rowIdx} className="border-b border-border-custom/50 hover:bg-bg-card/40 last:border-b-0">
                    {row.map((cell, cellIdx) => (
                      <td key={cellIdx} className="p-3 text-text-muted">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableHeaders = [];
        tableRows = [];
        isTable = false;
      }
    };

    // Helper for rendering inline formatting (bold, italic, inline code, links)
    const renderInline = (str: string): React.ReactNode[] => {
      let parts: React.ReactNode[] = [];
      let temp = str;
      let keyIdx = 0;

      // Regex matches
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      const boldRegex = /\*\*([^*]+)\*\*/g;
      const codeRegex = /`([^`]+)`/g;

      // Simple tokenizer replacement
      // Find links
      let match;
      let lastIndex = 0;
      let segments: { type: "text" | "link" | "bold" | "code"; content: string; url?: string }[] = [];

      // We do a sequential parsing using a simpler approach
      // For absolute correctness without infinite loops, we can replace links, then bold, then code.
      // Let's implement a quick parser segmentizer
      let parsed = false;

      // Parse links first
      let tempStr = str;
      let offset = 0;
      
      // We will parse with simple regex splits for bold and code since it's the safest:
      // Fallback: simple text parsing for standard markdown nodes
      const elements: React.ReactNode[] = [];
      
      // Let's do a simple splitting approach for inline elements:
      // We'll replace bold (**bold**) and inline code (`code`) and links ([text](url))
      // Since it's a presentation layer, we'll write a clean, safe string formatter:
      // Replace inline code spans
      let cursor = 0;
      
      // Let's extract tokens using character scan to avoid complex regex collision:
      const tokens: { type: string; val: string; link?: string }[] = [];
      let currentToken = "";
      
      for (let idx = 0; idx < str.length; idx++) {
        // Look ahead for links
        if (str[idx] === "[" && str.indexOf("]", idx) !== -1) {
          const closeBracket = str.indexOf("]", idx);
          if (str[closeBracket + 1] === "(" && str.indexOf(")", closeBracket) !== -1) {
            const closeParen = str.indexOf(")", closeBracket);
            if (currentToken) {
              tokens.push({ type: "text", val: currentToken });
              currentToken = "";
            }
            const linkText = str.slice(idx + 1, closeBracket);
            const linkUrl = str.slice(closeBracket + 2, closeParen);
            tokens.push({ type: "link", val: linkText, link: linkUrl });
            idx = closeParen;
            continue;
          }
        }
        
        // Look ahead for bold
        if (str[idx] === "*" && str[idx + 1] === "*") {
          const nextBold = str.indexOf("**", idx + 2);
          if (nextBold !== -1) {
            if (currentToken) {
              tokens.push({ type: "text", val: currentToken });
              currentToken = "";
            }
            tokens.push({ type: "bold", val: str.slice(idx + 2, nextBold) });
            idx = nextBold + 1;
            continue;
          }
        }

        // Look ahead for inline code
        if (str[idx] === "`") {
          const nextCode = str.indexOf("`", idx + 1);
          if (nextCode !== -1) {
            if (currentToken) {
              tokens.push({ type: "text", val: currentToken });
              currentToken = "";
            }
            tokens.push({ type: "code", val: str.slice(idx + 1, nextCode) });
            idx = nextCode;
            continue;
          }
        }

        currentToken += str[idx];
      }
      
      if (currentToken) {
        tokens.push({ type: "text", val: currentToken });
      }

      return tokens.map((token, index) => {
        const k = `inline-${index}`;
        if (token.type === "bold") {
          return <strong key={k} className="font-bold text-text-main">{token.val}</strong>;
        }
        if (token.type === "code") {
          return <code key={k} className="px-1.5 py-0.5 rounded bg-bg-base border border-border-custom font-mono text-xs text-primary font-semibold">{token.val}</code>;
        }
        if (token.type === "link") {
          const isExternal = token.link?.startsWith("http");
          return (
            <a 
              key={k} 
              href={token.link} 
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="text-primary font-semibold hover:underline"
            >
              {token.val}
            </a>
          );
        }
        return <span key={k}>{token.val}</span>;
      });
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      // Fenced Code Block Handler
      if (trimmed.startsWith("```")) {
        flushList();
        flushTable();
        if (isCodeBlock) {
          flushCode();
        } else {
          isCodeBlock = true;
          codeLanguage = trimmed.replace("```", "").trim();
        }
        continue;
      }

      if (isCodeBlock) {
        codeContent.push(line);
        continue;
      }

      // Table Row Handler
      if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
        flushList();
        flushCode();
        
        // Skip separator line (e.g. |---|---|)
        if (trimmed.includes("---") || trimmed.includes(":---")) {
          isTable = true;
          continue;
        }

        const cells = trimmed
          .split("|")
          .map((c) => c.trim())
          .filter((_, idx, arr) => idx !== 0 && idx !== arr.length - 1);

        if (!isTable) {
          tableHeaders = cells;
          isTable = true;
        } else {
          tableRows.push(cells);
        }
        continue;
      } else {
        if (isTable) {
          flushTable();
        }
      }

      // Headers Handler
      if (trimmed.startsWith("#")) {
        flushList();
        flushCode();
        flushTable();
        
        const level = trimmed.split(" ")[0].length;
        const text = trimmed.replace(/^#+\s+/, "");
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        
        const inlineContent = renderInline(text);

        if (level === 1) {
          blocks.push(<h1 key={i} className="text-3xl font-extrabold text-text-main mt-8 mb-4 border-b border-border-custom pb-2 leading-tight">{inlineContent}</h1>);
        } else if (level === 2) {
          blocks.push(<h2 id={id} key={i} className="text-2xl font-bold text-text-main mt-8 mb-4 border-b border-border-custom/50 pb-1 leading-snug">{inlineContent}</h2>);
        } else if (level === 3) {
          blocks.push(<h3 id={id} key={i} className="text-xl font-bold text-text-main mt-6 mb-3 leading-normal">{inlineContent}</h3>);
        } else {
          blocks.push(<h4 key={i} className="text-lg font-semibold text-text-main mt-4 mb-2">{inlineContent}</h4>);
        }
        continue;
      }

      // Divider Handler
      if (trimmed === "---" || trimmed === "***") {
        flushList();
        flushCode();
        flushTable();
        blocks.push(<hr key={i} className="my-8 border-t border-border-custom" />);
        continue;
      }

      // Blockquote / Callout Handler
      if (trimmed.startsWith(">")) {
        flushList();
        flushCode();
        flushTable();
        
        const quoteText = trimmed.replace(/^>\s*/, "");
        blocks.push(
          <blockquote key={i} className="border-l-4 border-primary pl-4 my-6 italic text-text-muted bg-primary/5 py-3 pr-4 rounded-r-xl">
            {renderInline(quoteText)}
          </blockquote>
        );
        continue;
      }

      // Unordered list item
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        flushTable();
        flushCode();
        if (isOrderedList && currentList.length > 0) {
          flushList();
        }
        isOrderedList = false;
        const listText = trimmed.replace(/^[-*]\s+/, "");
        currentList.push(<li key={`li-${i}`}>{renderInline(listText)}</li>);
        continue;
      }

      // Ordered list item
      if (/^\d+\.\s+/.test(trimmed)) {
        flushTable();
        flushCode();
        if (!isOrderedList && currentList.length > 0) {
          flushList();
        }
        isOrderedList = true;
        const listText = trimmed.replace(/^\d+\.\s+/, "");
        currentList.push(<li key={`li-${i}`}>{renderInline(listText)}</li>);
        continue;
      }

      // Empty Line
      if (trimmed === "") {
        flushList();
        continue;
      }

      // Normal Paragraph
      flushList();
      flushCode();
      flushTable();
      blocks.push(
        <p key={i} className="text-base text-text-muted leading-relaxed mb-4">
          {renderInline(line)}
        </p>
      );
    }

    // Flush any leftover open blocks
    flushList();
    flushCode();
    flushTable();

    return blocks;
  };

  return <div className="markdown-body space-y-4">{parseBlocks(content)}</div>;
}
