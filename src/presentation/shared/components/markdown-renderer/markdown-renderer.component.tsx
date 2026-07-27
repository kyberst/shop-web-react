import React from 'react';
import { MarkdownRendererProps } from './markdown-renderer.types';
import { parseMarkdownBlocks, renderInlineMarkdown } from './markdown-renderer.utils';

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content = '', className = '' }) => {
  const blocks = parseMarkdownBlocks(content);

  return (
    <div className={`space-y-2 text-sm leading-relaxed ${className}`}>
      {blocks.map((block, idx) => {
        if (block.type === 'paragraph' && block.text) {
          return (
            <p key={idx} className="my-1">
              {renderInlineMarkdown(block.text)}
            </p>
          );
        }

        if (block.type === 'ol' && block.items) {
          return (
            <ol key={idx} className="list-decimal list-outside my-2 space-y-1.5 pl-5">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="leading-snug">
                  {renderInlineMarkdown(item)}
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === 'ul' && block.items) {
          return (
            <ul key={idx} className="list-disc list-outside my-2 space-y-1.5 pl-5">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="leading-snug">
                  {renderInlineMarkdown(item)}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === 'header' && block.text) {
          return (
            <h4 key={idx} className="font-bold text-gray-900 mt-2 mb-1">
              {renderInlineMarkdown(block.text)}
            </h4>
          );
        }

        if (block.type === 'blockquote' && block.text) {
          return (
            <blockquote key={idx} className="border-l-2 border-blue-500 pl-3 italic text-gray-600 my-2">
              {renderInlineMarkdown(block.text)}
            </blockquote>
          );
        }

        if (block.type === 'codeblock' && block.text) {
          return (
            <pre key={idx} className="bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-xs my-2 font-mono">
              <code>{block.text}</code>
            </pre>
          );
        }

        return null;
      })}
    </div>
  );
};
