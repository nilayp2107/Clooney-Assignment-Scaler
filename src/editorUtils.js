// Utility functions for PaginationPlus commands
export const updateDocumentHeader = (editor, left, right = "Page {page}") => {
  if (!editor) return;
  editor.chain().focus().updateHeaderContent(left, right).run();
};

export const updateDocumentFooter = (editor, left, right = "Page {page} of {total}") => {
  if (!editor) return;
  editor.chain().focus().updateFooterContent(left, right).run();
};

export const insertManualPageSpace = (editor) => {
  if (!editor) return;
  let chain = editor.chain().focus();
  for (let i = 0; i < 16; i++) {
    chain = chain.setHardBreak();
  }
  chain.run();
};