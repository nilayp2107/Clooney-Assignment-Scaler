import React, { useState } from 'react';

export const PaginationDialogs = ({ editor, type, onClose }) => {
  // Local state for the input field
  const [inputValue, setInputValue] = useState("");
  // Local state to toggle between "Page Number" mode and "Custom Text" mode for Footer
  const [footerMode, setFooterMode] = useState("page");

  const handleApply = () => {
    if (!editor) return;

    if (type === 'header') {
      // 1. UPDATE HEADER
      editor.chain().focus()
        .updateHeaderContent(
          {inputValue}, 
          'Page {page}'
        )
        .run();
    } else {
      // 2. UPDATE FOOTER
      const leftContent = footerMode === 'page' 
        ? 'Confidential' 
        : `© ${new Date().getFullYear()} ${inputValue}`;

      editor.chain().focus()
        .updateFooterContent(
          leftContent, 
          'Page {page} of {total}'
        )
        .run();
    }

    // Close the modal after applying
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{type === 'header' ? 'Edit Header' : 'Edit Footer'}</h3>
        
        {type === 'footer' && (
          <div className="toggle-group" style={{ marginBottom: '10px' }}>
            <button 
              type="button"
              onClick={() => setFooterMode('page')} 
              className={footerMode === 'page' ? 'active' : ''}
            >
              Page Numbers Only
            </button>
            <button 
              type="button"
              onClick={() => setFooterMode('text')} 
              className={footerMode === 'text' ? 'active' : ''}
            >
              Custom Footer Text
            </button>
          </div>
        )}

        {/* Input is hidden if Footer is in 'page' mode, unless you want to allow custom text there too */}
        {(type === 'header' || footerMode === 'text') && (
          <input 
            type="text" 
            placeholder={type === 'header' ? "Enter Header Title..." : "Enter Footer Copyright..."}
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)} 
            style={{ width: '100%', padding: '8px', marginBottom: '15px' }}
          />
        )}
        
        <div className="modal-actions" style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{ background: '#ccc' }}>Cancel</button>
          <button 
            onClick={handleApply} 
            style={{ background: '#007bff', color: 'white' }}
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
};