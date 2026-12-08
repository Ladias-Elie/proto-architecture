import { isValidElement, type ReactNode } from "react";

export type FaqItem = {
  question: string;
  answer: ReactNode;
};

// Block-level tags whose text should be separated from its neighbours.
const BLOCK_TAGS = new Set(["div", "p", "li", "ul", "ol", "h3", "h4", "br", "tr", "td"]);

/** Plain text of a static JSX tree, as it reads on the page. */
function nodeToText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    const text = nodeToText(node.props.children);
    return typeof node.type === "string" && BLOCK_TAGS.has(node.type) ? ` ${text} ` : text;
  }
  return "";
}

/**
 * FAQPage JSON-LD built from the same items the page displays, so the
 * structured data always matches the visible questions and answers.
 */
export function faqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: nodeToText(item.answer).replace(/\s+/g, " ").trim(),
      },
    })),
  };
}
