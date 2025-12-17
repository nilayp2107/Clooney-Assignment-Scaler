import React from 'react';
import './WordEditor.css'
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
// The starter-Kit doesn't include the Underline so we need to install an extension 
import Underline from '@tiptap/extension-underline';
import { TextStyle } from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import FontFamily from '@tiptap/extension-font-family';
import Highlight from '@tiptap/extension-highlight';
// Alignment
import TextAlign from '@tiptap/extension-text-align';

//Pagination
import { PaginationPlus, PAGE_SIZES } from 'tiptap-pagination-plus';
import { PageBreak } from './PageBreak'; // Page Break

// Headers and Footers
import { PaginationDialogs } from './PaginationDialogs';
import { updateDocumentHeader, updateDocumentFooter } from './editorUtils';

// List of Fonts
const fonts = [
  "Inter", "Arial", "Times New Roman", "Courier New", "Georgia", 
  "Verdana", "Tahoma", "Trebuchet MS", "Impact", "Comic Sans MS",
  "Roboto", "Open Sans", "Montserrat", "Playfair Display", "Oswald",
  "Raleway", "Lato", "Merriweather", "Poppins", "Ubuntu"
];

const WordEditor = () => {
  const [currentLine, setCurrentLine] = React.useState(1);
  const [activeDialog, setActiveDialog] = React.useState(null);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: { keepMarks: true, keepAttributes: false },
        orderedList: { keepMarks: true, keepAttributes: false },
        }),
      Underline,
      FontFamily,
      TextStyle,
      Color,
      PageBreak,
      Highlight,
      TextAlign.configure({
        types: ['heading', 'paragraph'], // Which elements can be aligned
      }),
      PaginationPlus.configure({
        pageHeight: 842,
        pageWidth: 789,
        pageGap: 20,
        pageGapBorderSize: 1,
        pageGapBorderColor: "#e5e5e5",
        pageBreakBackground: "#F7F7F8",
        pageHeaderHeight: 25,
        pageFooterHeight: 25,
        footerRight: "Page Number",
        footerLeft: "Page {page}",
        headerLeft: "Document Title",
        headerRight: "Header Right",
        marginTop: 30,
        marginBottom: 50,
        marginLeft: 70,
        marginRight: 70,
        contentMarginTop: 30,
        contentMarginBottom: 30,
      }),
    ],
    onSelectionUpdate: ({ editor }) => {
        const line = getCurrentLineNumber(editor);
        setCurrentLine(line);
    },
    content: '<p>Start typing your document...</p>',
  },
  []
);
  if (!editor) {
    return null;
  }

  return (
    <div className="word-container">
      <div className="toolbar">
        {/* Basic Formatting Buttons - Bold, Italic, Underline */}

        {/* BOLD BUTTON*/}
        <button 
          onClick={() => {
            const { from, to } = editor.state.selection;
            if(from !== to){
                editor.chain().focus().toggleBold().run();
            }
            }
          }
          className={editor.isActive('bold') ? 'is-active' : ''}
        >
          Bold
        </button>

        {/* ITALIC BUTTON*/}
        <button 
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={editor.isActive('italic') ? 'is-active' : ''}
        >
          Italic
        </button>

        {/* UNDERLINE BUTTON*/}
        <button 
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={editor.isActive('underline') ? 'is-active' : ''}
        >
          Underline
        </button>
      </div>

      <div className="heading">
        {/* Basic Formatting Buttons - Title, Subtitle, Heading 1, Heading 2, Heading 3 */}
        <button 
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}
        >
          H1
        </button>

        <button 
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={editor.isActive('heading', { level: 3 }) ? 'is-active' : ''}
        >
          H2
        </button>

        <button 
          onClick={() => editor.chain().focus().toggleHeading({ level: 5 }).run()}
          className={editor.isActive('heading', { level: 5 }) ? 'is-active' : ''}
        >
          H3
        </button>
        <button 
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}
        >
          Title
        </button>

        <button 
          onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
          className={editor.isActive('heading', { level: 4 }) ? 'is-active' : ''}
        >
          SubTitle
        </button>
      </div>

      <div className="color-and-font">
        {/* Change Color and Font */}
        <select 
          onChange={(e) => editor.chain().focus().setFontFamily(e.target.value).run()}
          className="font-select"
        >
          <option value="">Default Font</option>
          {fonts.map(font => (
            <option key={font} value={font}>{font}</option>
          ))}
        </select>

        {/* 2. Font Color Picker */}
          <label>Font</label>
          <input
            type="color"
            onInput={(e) => editor.chain().focus().setColor(e.target.value).run()}
            value={editor.getAttributes('textStyle').color || '#000000'}
          />

        {/* 3. Highlight Color Picker */}
          <label>Highlight</label>
          <input
            type="color"
            onInput={(e) => editor.chain().focus().toggleHighlight({ color: e.target.value }).run()}
            value={editor.getAttributes('highlight').color || '#ffff00'}
          />
      </div>

      <div className="list">
        {/* --- List Section --- */}
        <div className="button-group">
          <button 
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={editor.isActive('bulletList') ? 'is-active' : ''}
          >
            • Bullet List
          </button>
          <button 
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={editor.isActive('orderedList') ? 'is-active' : ''}
          >
            1. Numbered List
          </button>
        </div>

        {/* --- Alignment Section --- */}
        <div className="button-group">
          <button 
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
            className={editor.isActive({ textAlign: 'left' }) ? 'is-active' : ''}
          >
            Left
          </button>
          <button 
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
            className={editor.isActive({ textAlign: 'center' }) ? 'is-active' : ''}
          >
            Center
          </button>
          <button 
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
            className={editor.isActive({ textAlign: 'right' }) ? 'is-active' : ''}
          >
            Right
          </button>


        <button onClick={() => insertManualPageSpace(editor)}>
        Insert Page Break
        </button>
        <span>Line: {currentLine}</span>

        </div>
        </div>

    <div className="editor-desktop">
      <div className="toolbar">
        <button onClick ={() => editor.chain().focus().updatePageWidth(900).run()}>Header</button>
        <button onClick={() => setActiveDialog('footer')}>Footer</button>
      </div>

      <EditorContent editor={editor} />

      {activeDialog && (
        <PaginationDialogs 
          editor={editor} 
          type={activeDialog} 
          onClose={() => setActiveDialog(null)} 
        />
      )}
    </div>

      <div className="editor-paper">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

export default WordEditor;