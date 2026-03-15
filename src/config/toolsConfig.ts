/**
 * Tools Configuration for Programmatic SEO
 * 
 * This configuration file defines all text and content tools available on the website.
 * Each tool has its own slug, metadata, and logic function for processing text.
 */

import {
  FileText,
  CaseSensitive,
  ListMinus,
  AlignLeft,
  Hash,
  Type,
  Copy,
  ArrowUpDown,
  Eraser,
  Link2,
  Mail,
} from "lucide-react";

// Type definitions for tool configuration
export interface ToolConfig {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: "text" | "formatting" | "generation" | "utility";
  keywords: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  howToUse: string[];
  logicFunction: (input: string, options?: Record<string, unknown>) => ToolResult;
  defaultOptions?: Record<string, unknown>;
}

export interface ToolResult {
  output?: string;
  stats?: Record<string, string | number>;
  error?: string;
}

// ==================== TOOL LOGIC FUNCTIONS ====================

/**
 * Word Counter - Counts words, characters, sentences, paragraphs
 */
const wordCounterLogic = (input: string): ToolResult => {
  if (!input.trim()) {
    return { stats: { words: 0, characters: 0, charactersNoSpaces: 0, sentences: 0, paragraphs: 0, lines: 0 } };
  }

  const words = input.trim().split(/\s+/).filter(word => word.length > 0).length;
  const characters = input.length;
  const charactersNoSpaces = input.replace(/\s/g, "").length;
  const sentences = input.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  const paragraphs = input.split(/\n\n+/).filter(p => p.trim().length > 0).length;
  const lines = input.split(/\n/).length;

  return {
    stats: {
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      lines,
    },
  };
};

/**
 * Case Converter - Converts text case
 */
const caseConverterLogic = (input: string, options?: Record<string, unknown>): ToolResult => {
  const caseType = (options?.caseType as string) || "uppercase";

  let output = "";
  switch (caseType) {
    case "uppercase":
      output = input.toUpperCase();
      break;
    case "lowercase":
      output = input.toLowerCase();
      break;
    case "titlecase":
      output = input.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
      break;
    case "sentencecase":
      output = input.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
      break;
    case "alternating":
      output = input
        .split("")
        .map((char, i) => (i % 2 === 0 ? char.toLowerCase() : char.toUpperCase()))
        .join("");
      break;
    case "inverse":
      output = input
        .split("")
        .map((char) => (char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase()))
        .join("");
      break;
    default:
      output = input.toUpperCase();
  }

  return { output };
};

/**
 * Remove Duplicate Lines - Removes duplicate lines from text
 */
const removeDuplicatesLogic = (input: string, options?: Record<string, unknown>): ToolResult => {
  const caseSensitive = options?.caseSensitive as boolean ?? false;
  const trimWhitespace = options?.trimWhitespace as boolean ?? true;

  let lines = input.split("\n");

  if (trimWhitespace) {
    lines = lines.map((line) => line.trim());
  }

  const seen = new Set<string>();
  const uniqueLines: string[] = [];
  let duplicatesRemoved = 0;

  for (const line of lines) {
    const key = caseSensitive ? line : line.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      uniqueLines.push(line);
    } else {
      duplicatesRemoved++;
    }
  }

  return {
    output: uniqueLines.join("\n"),
    stats: {
      originalLines: lines.length,
      uniqueLines: uniqueLines.length,
      duplicatesRemoved,
    },
  };
};

/**
 * Lorem Ipsum Generator - Generates placeholder text
 */
const loremIpsumLogic = (_input: string, options?: Record<string, unknown>): ToolResult => {
  const paragraphs = Math.min(Math.max((options?.paragraphs as number) || 3, 1), 20);

  const loremWords = [
    "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
    "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
    "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
    "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
    "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
    "velit", "esse", "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint",
    "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui", "officia",
    "deserunt", "mollit", "anim", "id", "est", "laborum"
  ];

  const generateSentence = (minWords: number, maxWords: number): string => {
    const wordCount = Math.floor(Math.random() * (maxWords - minWords + 1)) + minWords;
    const words: string[] = [];
    for (let i = 0; i < wordCount; i++) {
      const randomWord = loremWords[Math.floor(Math.random() * loremWords.length)];
      words.push(randomWord);
    }
    const sentence = words.join(" ");
    return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
  };

  const generateParagraph = (minSentences: number, maxSentences: number): string => {
    const sentenceCount = Math.floor(Math.random() * (maxSentences - minSentences + 1)) + minSentences;
    const sentences: string[] = [];
    for (let i = 0; i < sentenceCount; i++) {
      sentences.push(generateSentence(8, 20));
    }
    return sentences.join(" ");
  };

  const result: string[] = [];
  for (let i = 0; i < paragraphs; i++) {
    result.push(generateParagraph(4, 7));
  }

  return {
    output: result.join("\n\n"),
    stats: {
      paragraphs,
      totalWords: result.join(" ").split(" ").length,
    },
  };
};

/**
 * Character Counter - Detailed character analysis
 */
const characterCounterLogic = (input: string): ToolResult => {
  const letters = (input.match(/[a-zA-Z]/g) || []).length;
  const digits = (input.match(/\d/g) || []).length;
  const spaces = (input.match(/\s/g) || []).length;
  const punctuation = (input.match(/[.,!?;:'"(){}[\]-]/g) || []).length;
  const special = input.length - letters - digits - spaces - punctuation;
  const words = input.trim() ? input.trim().split(/\s+/).length : 0;

  return {
    stats: {
      totalCharacters: input.length,
      letters,
      digits,
      spaces,
      punctuation,
      specialCharacters: special,
      words,
    },
  };
};

/**
 * Text Reverser - Reverses text in various ways
 */
const textReverserLogic = (input: string, options?: Record<string, unknown>): ToolResult => {
  const mode = (options?.mode as string) || "characters";

  let output = "";
  switch (mode) {
    case "characters":
      output = input.split("").reverse().join("");
      break;
    case "words":
      output = input
        .split(" ")
        .reverse()
        .join(" ");
      break;
    case "lines":
      output = input.split("\n").reverse().join("\n");
      break;
    case "sentences":
      output = input
        .split(/(?<=[.!?])\s*/)
        .reverse()
        .join(" ");
      break;
    default:
      output = input.split("").reverse().join("");
  }

  return { output };
};

/**
 * Remove Extra Spaces - Cleans up whitespace
 */
const removeExtraSpacesLogic = (input: string): ToolResult => {
  const originalLength = input.length;
  
  // Remove leading/trailing spaces from each line and collapse multiple spaces
  let output = input
    .split("\n")
    .map(line => line.trim().replace(/\s+/g, " "))
    .join("\n")
    .trim();

  // Remove multiple blank lines
  output = output.replace(/\n{3,}/g, "\n\n");

  return {
    output,
    stats: {
      originalLength,
      newLength: output.length,
      spacesRemoved: originalLength - output.length,
    },
  };
};

/**
 * Sort Lines - Sorts lines alphabetically
 */
const sortLinesLogic = (input: string, options?: Record<string, unknown>): ToolResult => {
  const reverse = options?.reverse as boolean ?? false;
  const caseSensitive = options?.caseSensitive as boolean ?? false;
  const removeEmpty = options?.removeEmpty as boolean ?? true;

  let lines = input.split("\n");

  if (removeEmpty) {
    lines = lines.filter(line => line.trim().length > 0);
  }

  lines.sort((a, b) => {
    const aCompare = caseSensitive ? a : a.toLowerCase();
    const bCompare = caseSensitive ? b : b.toLowerCase();
    return aCompare.localeCompare(bCompare);
  });

  if (reverse) {
    lines.reverse();
  }

  return {
    output: lines.join("\n"),
    stats: {
      totalLines: lines.length,
    },
  };
};

/**
 * Find and Replace - Replaces text patterns
 */
const findReplaceLogic = (input: string, options?: Record<string, unknown>): ToolResult => {
  const find = (options?.find as string) || "";
  const replace = (options?.replace as string) || "";
  const caseSensitive = options?.caseSensitive as boolean ?? true;
  const useRegex = options?.useRegex as boolean ?? false;

  if (!find) {
    return { output: input, stats: { replacements: 0 } };
  }

  try {
    let replacements = 0;
    let output: string;

    if (useRegex) {
      const flags = caseSensitive ? "g" : "gi";
      const regex = new RegExp(find, flags);
      output = input.replace(regex, (match) => {
        replacements++;
        return replace;
      });
    } else {
      const flags = caseSensitive ? "" : "i";
      const escapedFind = find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escapedFind, `${flags}g`);
      output = input.replace(regex, (match) => {
        replacements++;
        return replace;
      });
    }

    return {
      output,
      stats: { replacements },
    };
  } catch {
    return { error: "Invalid search pattern. Please check your input.", output: input };
  }
};

/**
 * URL Encoder/Decoder - Encodes or decodes URLs
 */
const urlEncoderLogic = (input: string, options?: Record<string, unknown>): ToolResult => {
  const mode = (options?.mode as string) || "encode";

  try {
    let output: string;
    if (mode === "encode") {
      output = encodeURIComponent(input);
    } else {
      output = decodeURIComponent(input);
    }

    return { output };
  } catch {
    return { error: "Invalid input for URL encoding/decoding.", output: input };
  }
};

/**
 * Email Extractor - Extracts email addresses from text
 */
const emailExtractorLogic = (input: string): ToolResult => {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const emails = input.match(emailRegex) || [];

  // Remove duplicates and sort
  const uniqueEmails = [...new Set(emails)].sort();

  return {
    output: uniqueEmails.join("\n"),
    stats: {
      totalEmails: uniqueEmails.length,
      duplicateEmails: emails.length - uniqueEmails.length,
    },
  };
};

// ==================== TOOLS CONFIGURATION ARRAY ====================

export const toolsConfig: ToolConfig[] = [
  {
    id: "word-counter",
    slug: "word-counter",
    title: "Word Counter",
    shortDescription: "Count words, characters, sentences, and paragraphs in your text",
    description: "A powerful word counter tool that provides detailed statistics about your text including word count, character count, sentence count, paragraph count, and more. Perfect for writers, students, and content creators.",
    icon: FileText,
    category: "text",
    keywords: ["word count", "character count", "text counter", "word checker", "character checker", "text statistics"],
    faqs: [
      {
        question: "How does the word counter work?",
        answer: "Our word counter analyzes your text and counts words by splitting on whitespace characters. It also counts characters, sentences, paragraphs, and lines to give you comprehensive text statistics.",
      },
      {
        question: "Is the word counter accurate?",
        answer: "Yes, our word counter uses standard counting methods recognized by most writing tools. It handles edge cases like multiple spaces and different line endings correctly.",
      },
      {
        question: "Does the word counter work with different languages?",
        answer: "Yes, our word counter works with most languages including English, Spanish, French, German, and many others. It counts words based on whitespace separation.",
      },
    ],
    howToUse: [
      "Paste or type your text into the input area above",
      "The tool will automatically analyze your text",
      "View detailed statistics including words, characters, sentences, and paragraphs",
      "Use these insights to meet word count requirements for your documents",
    ],
    logicFunction: wordCounterLogic,
  },
  {
    id: "case-converter",
    slug: "case-converter",
    title: "Case Converter",
    shortDescription: "Convert text to uppercase, lowercase, title case, and more",
    description: "Easily convert your text between different cases: uppercase, lowercase, title case, sentence case, alternating case, and inverse case. A must-have tool for formatting text quickly.",
    icon: CaseSensitive,
    category: "formatting",
    keywords: ["case converter", "uppercase", "lowercase", "title case", "text case", "capitalization"],
    faqs: [
      {
        question: "What cases can I convert my text to?",
        answer: "You can convert text to: UPPERCASE, lowercase, Title Case, Sentence case, aLtErNaTiNg CaSe, and iNVERSE cASE.",
      },
      {
        question: "When should I use title case vs sentence case?",
        answer: "Use title case for headlines and titles where important words are capitalized. Use sentence case for regular text where only the first word of each sentence is capitalized.",
      },
      {
        question: "Does the case converter preserve special characters?",
        answer: "Yes, special characters, numbers, and punctuation are preserved. Only letter casing is modified.",
      },
    ],
    howToUse: [
      "Enter or paste your text in the input area",
      "Select the desired case conversion type",
      "Click the 'Convert' button to transform your text",
      "Copy the converted text to use in your documents",
    ],
    logicFunction: caseConverterLogic,
    defaultOptions: { caseType: "uppercase" },
  },
  {
    id: "remove-duplicate-lines",
    slug: "remove-duplicate-lines",
    title: "Remove Duplicate Lines",
    shortDescription: "Remove duplicate lines from your text instantly",
    description: "Quickly remove duplicate lines from any text. Perfect for cleaning up lists, removing repeated entries, and organizing data. Works with case-sensitive and case-insensitive options.",
    icon: ListMinus,
    category: "utility",
    keywords: ["remove duplicates", "duplicate lines", "unique lines", "remove repeated lines", "deduplicate text"],
    faqs: [
      {
        question: "How does the duplicate line remover work?",
        answer: "The tool scans each line of your text and keeps only the first occurrence of each unique line. You can choose case-sensitive or case-insensitive comparison.",
      },
      {
        question: "Does the order of lines change?",
        answer: "No, the original order of lines is preserved. Only duplicate lines are removed, leaving the first occurrence in its original position.",
      },
      {
        question: "Can I remove duplicates case-insensitively?",
        answer: "Yes, enable the 'Case Sensitive' option to treat 'Hello' and 'hello' as different lines, or disable it to treat them as duplicates.",
      },
    ],
    howToUse: [
      "Paste your text with duplicate lines into the input area",
      "Choose whether to use case-sensitive comparison",
      "Click 'Remove Duplicates' to process your text",
      "The result shows unique lines with duplicate count statistics",
    ],
    logicFunction: removeDuplicatesLogic,
    defaultOptions: { caseSensitive: false, trimWhitespace: true },
  },
  {
    id: "lorem-ipsum-generator",
    slug: "lorem-ipsum-generator",
    title: "Lorem Ipsum Generator",
    shortDescription: "Generate placeholder text for your designs and mockups",
    description: "Generate professional lorem ipsum placeholder text for your designs, mockups, and layouts. Customize the number of paragraphs you need for your project.",
    icon: AlignLeft,
    category: "generation",
    keywords: ["lorem ipsum", "placeholder text", "dummy text", "filler text", "mockup text", "design placeholder"],
    faqs: [
      {
        question: "What is Lorem Ipsum?",
        answer: "Lorem Ipsum is placeholder text used in the printing and typesetting industry since the 1500s. It helps designers focus on layout without being distracted by readable content.",
      },
      {
        question: "Why use Lorem Ipsum instead of random text?",
        answer: "Lorem Ipsum has a more-or-less normal distribution of letters, making it look like readable English. This gives a better sense of how your final design will look with real content.",
      },
      {
        question: "How many paragraphs can I generate?",
        answer: "You can generate between 1 and 20 paragraphs of Lorem Ipsum text. Each paragraph contains 4-7 sentences with random lengths.",
      },
    ],
    howToUse: [
      "Specify the number of paragraphs you want to generate (1-20)",
      "Click 'Generate' to create your Lorem Ipsum text",
      "Copy the generated text to use in your designs",
      "Regenerate as many times as needed for different text",
    ],
    logicFunction: loremIpsumLogic,
    defaultOptions: { paragraphs: 3 },
  },
  {
    id: "character-counter",
    slug: "character-counter",
    title: "Character Counter",
    shortDescription: "Detailed character analysis including letters, digits, and special characters",
    description: "Get detailed character analysis of your text including counts for letters, digits, spaces, punctuation, and special characters. Perfect for SMS, Twitter, and form validation.",
    icon: Hash,
    category: "text",
    keywords: ["character counter", "letter count", "digit count", "special characters", "character analysis"],
    faqs: [
      {
        question: "What does the character counter analyze?",
        answer: "It breaks down your text into: total characters, letters (A-Z, a-z), digits (0-9), spaces, punctuation marks, and special characters.",
      },
      {
        question: "Why would I need a detailed character count?",
        answer: "Different platforms have different character limits. SMS allows 160 characters, Twitter allows 280. Some forms need specific character counts for validation.",
      },
      {
        question: "Does this count spaces as characters?",
        answer: "Yes, spaces are counted separately and included in the total character count. The tool shows both with and without spaces.",
      },
    ],
    howToUse: [
      "Paste your text into the input area",
      "View the detailed breakdown of character types",
      "See counts for letters, digits, spaces, punctuation, and special characters",
      "Use this information for form validation or platform limits",
    ],
    logicFunction: characterCounterLogic,
  },
  {
    id: "text-reverser",
    slug: "text-reverser",
    title: "Text Reverser",
    shortDescription: "Reverse your text by characters, words, or lines",
    description: "Reverse text in multiple ways: by characters, words, lines, or sentences. A fun and useful tool for creating mirrored text or rearranging content.",
    icon: ArrowUpDown,
    category: "utility",
    keywords: ["text reverser", "reverse text", "mirror text", "flip text", "backwards text"],
    faqs: [
      {
        question: "What can I reverse with this tool?",
        answer: "You can reverse text by: characters (mirrors the entire text), words (reverses word order), lines (reverses line order), or sentences (reverses sentence order).",
      },
      {
        question: "Why would I need to reverse text?",
        answer: "Text reversing can be used for creating puzzles, testing text processing algorithms, or just for fun. Some languages are read right-to-left, and this can help with testing.",
      },
      {
        question: "Does reversing preserve formatting?",
        answer: "Character reversal reverses everything including punctuation. Word and line reversal preserves the internal structure of each element.",
      },
    ],
    howToUse: [
      "Enter your text in the input area",
      "Select the reversal mode (characters, words, lines, or sentences)",
      "Click 'Reverse' to transform your text",
      "Copy the reversed text for your needs",
    ],
    logicFunction: textReverserLogic,
    defaultOptions: { mode: "characters" },
  },
  {
    id: "remove-extra-spaces",
    slug: "remove-extra-spaces",
    title: "Remove Extra Spaces",
    shortDescription: "Clean up whitespace and remove extra spaces from text",
    description: "Remove extra spaces, tabs, and blank lines from your text. Perfect for cleaning up copied text, formatting documents, and reducing file size.",
    icon: Eraser,
    category: "formatting",
    keywords: ["remove spaces", "extra spaces", "whitespace remover", "clean text", "trim spaces"],
    faqs: [
      {
        question: "What types of whitespace are removed?",
        answer: "The tool removes: leading/trailing spaces from each line, multiple consecutive spaces (reduced to one), and excessive blank lines (reduced to maximum two).",
      },
      {
        question: "Will this affect my formatting?",
        answer: "The tool preserves paragraph breaks (double line breaks) while removing excessive whitespace. Your document structure remains intact.",
      },
      {
        question: "Can I undo the changes?",
        answer: "The original text is not modified. You can always regenerate the cleaned version or use your browser's undo if you paste over the original.",
      },
    ],
    howToUse: [
      "Paste your text with extra spaces into the input area",
      "Click 'Clean Spaces' to process your text",
      "Review the cleaned output and statistics",
      "Copy the cleaned text for your use",
    ],
    logicFunction: removeExtraSpacesLogic,
  },
  {
    id: "sort-lines",
    slug: "sort-lines",
    title: "Sort Lines",
    shortDescription: "Sort lines alphabetically in ascending or descending order",
    description: "Sort lines of text alphabetically. Choose between ascending or descending order, case-sensitive or case-insensitive sorting. Great for organizing lists and data.",
    icon: Type,
    category: "utility",
    keywords: ["sort lines", "alphabetical sort", "organize lines", "sort text", "order lines"],
    faqs: [
      {
        question: "How does the sorting work?",
        answer: "Lines are sorted alphabetically using locale-aware comparison. You can choose case-sensitive sorting (A-Z then a-z) or case-insensitive sorting.",
      },
      {
        question: "Can I sort in descending order?",
        answer: "Yes, you can toggle the 'Reverse Order' option to sort from Z to A instead of A to Z.",
      },
      {
        question: "What happens to empty lines?",
        answer: "By default, empty lines are removed during sorting. You can disable this if you want to keep them.",
      },
    ],
    howToUse: [
      "Paste your text with lines to sort into the input area",
      "Choose sort options (ascending/descending, case sensitivity)",
      "Click 'Sort Lines' to organize your text",
      "Copy the sorted output",
    ],
    logicFunction: sortLinesLogic,
    defaultOptions: { reverse: false, caseSensitive: false, removeEmpty: true },
  },
  {
    id: "find-replace",
    slug: "find-replace",
    title: "Find and Replace",
    shortDescription: "Find and replace text patterns in your content",
    description: "Powerful find and replace tool supporting plain text and regular expressions. Case-sensitive or case-insensitive options available.",
    icon: Copy,
    category: "utility",
    keywords: ["find replace", "text replacement", "search replace", "replace text", "find text"],
    faqs: [
      {
        question: "Can I use regular expressions?",
        answer: "Yes! Enable the 'Use Regex' option to search using regular expression patterns for more powerful matching.",
      },
      {
        question: "Is the find and replace case-sensitive?",
        answer: "By default, it's case-sensitive. You can toggle case-insensitive mode to match regardless of capitalization.",
      },
      {
        question: "Can I see how many replacements were made?",
        answer: "Yes, after running find and replace, the tool displays the total number of replacements made in your text.",
      },
    ],
    howToUse: [
      "Enter the text you want to find in the 'Find' field",
      "Enter the replacement text in the 'Replace' field",
      "Toggle case-sensitive and regex options as needed",
      "Click 'Replace All' to perform the replacement",
    ],
    logicFunction: findReplaceLogic,
    defaultOptions: { find: "", replace: "", caseSensitive: true, useRegex: false },
  },
  {
    id: "url-encoder",
    slug: "url-encoder",
    title: "URL Encoder/Decoder",
    shortDescription: "Encode or decode URLs and URL components",
    description: "Encode or decode URLs and URL components. Essential for web developers working with URLs, query parameters, and API endpoints.",
    icon: Link2,
    category: "utility",
    keywords: ["url encoder", "url decoder", "encode url", "decode url", "percent encoding"],
    faqs: [
      {
        question: "What is URL encoding?",
        answer: "URL encoding converts characters into a format that can be transmitted over the Internet. Special characters are replaced with % followed by hexadecimal digits.",
      },
      {
        question: "When should I use URL encoding?",
        answer: "Use URL encoding when: adding parameters to URLs, working with API requests, handling special characters in URLs, or preparing data for transmission.",
      },
      {
        question: "What's the difference between encoding and decoding?",
        answer: "Encoding converts readable text to URL-safe format. Decoding converts URL-encoded text back to its original readable form.",
      },
    ],
    howToUse: [
      "Enter your URL or text in the input area",
      "Select 'Encode' to convert to URL format or 'Decode' to convert back",
      "Click 'Process' to transform your text",
      "Copy the result for use in your application",
    ],
    logicFunction: urlEncoderLogic,
    defaultOptions: { mode: "encode" },
  },
  {
    id: "email-extractor",
    slug: "email-extractor",
    title: "Email Extractor",
    shortDescription: "Extract all email addresses from any text",
    description: "Extract all email addresses from any text or document. Automatically removes duplicates and sorts the results. Perfect for building email lists from documents.",
    icon: Mail,
    category: "utility",
    keywords: ["email extractor", "extract emails", "find emails", "email finder", "email list"],
    faqs: [
      {
        question: "How does the email extractor work?",
        answer: "The tool uses pattern matching to find email addresses in your text. It identifies valid email formats and extracts them automatically.",
      },
      {
        question: "Does it remove duplicate emails?",
        answer: "Yes, the tool automatically removes duplicate email addresses and provides a count of unique emails found.",
      },
      {
        question: "What email formats are recognized?",
        answer: "The tool recognizes standard email formats (user@domain.com) including subdomains, various TLDs, and common email patterns.",
      },
    ],
    howToUse: [
      "Paste your text containing email addresses into the input area",
      "Click 'Extract Emails' to find all email addresses",
      "View the list of unique emails sorted alphabetically",
      "Copy the extracted emails for your use",
    ],
    logicFunction: emailExtractorLogic,
  },
];

// Helper functions
export const getToolBySlug = (slug: string): ToolConfig | undefined => {
  return toolsConfig.find(tool => tool.slug === slug);
};

export const getToolsByCategory = (category: ToolConfig["category"]): ToolConfig[] => {
  return toolsConfig.filter(tool => tool.category === category);
};

export const searchTools = (query: string): ToolConfig[] => {
  const lowerQuery = query.toLowerCase();
  return toolsConfig.filter(
    tool =>
      tool.title.toLowerCase().includes(lowerQuery) ||
      tool.shortDescription.toLowerCase().includes(lowerQuery) ||
      tool.keywords.some(keyword => keyword.toLowerCase().includes(lowerQuery))
  );
};
