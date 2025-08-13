/*
  Drag & Drop Components
  - Dropzone for file upload: matches classes `.dropzone`, `.dropzone-input`, `.uploaded-files`, etc.
  - Sortable list using HTML5 drag-and-drop with classes `.sortable-list`, `.sortable-item`, `.drag-handle`, etc.
*/
import React, { useCallback, useRef, useState } from 'react';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

function formatSize(bytes) {
  if (!bytes) return '0 Bytes';
  const k = 1024; const sizes = ['Bytes','KB','MB','GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

function fileIcon(name) {
  const ext = (name.split('.').pop() || '').toLowerCase();
  const map = { pdf:'📄', doc:'📝', docx:'📝', jpg:'🖼️', jpeg:'🖼️', png:'🖼️', gif:'🖼️', xls:'📊', xlsx:'📊', txt:'📄' };
  return map[ext] || '📄';
}

export function Dropzone() {
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [drag, setDrag] = useState(false);

  const onFiles = useCallback((fileList) => {
    const next = [...files, ...Array.from(fileList).map(f => ({ name: f.name, size: f.size }))];
    setFiles(next);
    if (window.showToast) window.showToast('success','Files Uploaded',`${fileList.length} file(s) uploaded successfully`);
  }, [files]);

  const onChange = (e) => onFiles(e.target.files);

  const onDrop = (e) => {
    e.preventDefault(); e.stopPropagation(); setDrag(false);
    if (e.dataTransfer?.files?.length) onFiles(e.dataTransfer.files);
  };

  const onDragOver = (e) => { e.preventDefault(); setDrag(true); };
  const onDragLeave = (e) => { e.preventDefault(); setDrag(false); };

  const remove = (index) => setFiles(f => f.filter((_, i) => i !== index));

  return (
    <div>
      <div className={`dropzone ${drag ? 'dragover' : ''}`} onClick={()=>inputRef.current?.click()} onDrop={onDrop} onDragOver={onDragOver} onDragLeave={onDragLeave}>
        <input ref={inputRef} type="file" className="dropzone-input" multiple onChange={onChange} />
        <div className="dropzone-content">
          <div className="dropzone-icon">📁</div>
          <div className="dropzone-text">Drop files here or click to browse</div>
          <div className="dropzone-subtitle">Supports: PDF, DOC, Images (max 10MB each)</div>
        </div>
      </div>
      <div className="uploaded-files">
        {files.map((f, i) => (
          <div key={`${f.name}-${i}`} className="uploaded-file">
            <div className="file-icon">{fileIcon(f.name)}</div>
            <div className="file-info">
              <div className="file-name">{f.name}</div>
              <div className="file-size">{formatSize(f.size)}</div>
            </div>
            <button className="file-remove" onClick={()=>remove(i)}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SortableList() {
  const [items, setItems] = useState([
    { id: 1, title: 'Design System Components', subtitle: 'Core UI elements and patterns' },
    { id: 2, title: 'Form Validation', subtitle: 'Input validation and error handling' },
    { id: 3, title: 'Data Visualization', subtitle: 'Charts, graphs, and analytics' },
  ]);

  const dragItem = useRef(null);

  const handleDragStart = (e, index) => { dragItem.current = index; e.dataTransfer.effectAllowed = 'move'; };
  const handleDragOver = (e, index) => { e.preventDefault(); };
  const handleDrop = (e, index) => {
    e.preventDefault();
    const from = dragItem.current;
    if (from === null || from === index) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(index, 0, moved);
    dragItem.current = null;
    setItems(next);
  };

  return (
    <div className="sortable-list" id="sortable-list">
      {items.map((item, idx) => (
        <div
          key={item.id}
          className="sortable-item"
          draggable
          onDragStart={(e)=>handleDragStart(e, idx)}
          onDragOver={(e)=>handleDragOver(e, idx)}
          onDrop={(e)=>handleDrop(e, idx)}
        >
          <div className="drag-handle">⋮⋮</div>
          <div className="item-content">
            <div className="item-title">{item.title}</div>
            <div className="item-subtitle">{item.subtitle}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DragAndDrop() {
  return (
    <div>
      <div className="component-showcase">
        <h2 className="component-title">Drag & Drop</h2>
        <p className="component-description">File upload zones and sortable lists for intuitive interactions.</p>
        <Dropzone />
      </div>

      <div className="component-showcase">
        <h2 className="component-title">Sortable Lists</h2>
        <p className="component-description">Drag and drop reordering for lists and content management.</p>
        <SortableList />
      </div>
    </div>
  );
}
