'use client';

import { useEffect } from 'react';

function isEditableTarget(target) {
  if (!target || typeof target.closest !== 'function') {
    return false;
  }
  if (target.closest('input, textarea, select, [contenteditable="true"], .allow-select')) {
    return true;
  }
  return Boolean(target.isContentEditable);
}

export default function FrontendGuard() {
  useEffect(() => {
    const handleContextMenu = (event) => {
      if (isEditableTarget(event.target)) {
        return;
      }
      event.preventDefault();
    };

    const handleClipboard = (event) => {
      if (isEditableTarget(event.target)) {
        return;
      }
      event.preventDefault();
    };

    const handleDragStart = (event) => {
      if (isEditableTarget(event.target)) {
        return;
      }
      event.preventDefault();
    };

    const handleKeyDown = (event) => {
      const key = (event.key || '').toLowerCase();
      const ctrlOrMeta = event.ctrlKey || event.metaKey;

      if (key === 'f12') {
        event.preventDefault();
        return;
      }

      if (ctrlOrMeta && event.shiftKey && ['i', 'j', 'c', 'k'].includes(key)) {
        event.preventDefault();
        return;
      }

      if (ctrlOrMeta && ['u', 's'].includes(key)) {
        event.preventDefault();
        return;
      }

      if (ctrlOrMeta && !event.shiftKey && key === 'c' && !isEditableTarget(event.target)) {
        event.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleClipboard);
    document.addEventListener('cut', handleClipboard);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleClipboard);
      document.removeEventListener('cut', handleClipboard);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}
