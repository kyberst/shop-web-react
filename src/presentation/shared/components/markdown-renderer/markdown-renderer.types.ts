export interface MarkdownRendererProps {
  content?: string;
  className?: string;
}

export type BlockType = 'paragraph' | 'ul' | 'ol' | 'header' | 'blockquote' | 'codeblock';

export interface MarkdownBlock {
  type: BlockType;
  level?: number;
  items?: string[];
  text?: string;
}
