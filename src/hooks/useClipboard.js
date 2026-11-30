import { useState, useCallback, useRef } from 'react';

/**
 * Resilient clipboard hook with fallback and visual feedback state.
 */
export function useClipboard(timeout = 1600) {
  const [copiedKey, setCopiedKey] = useState(null);
  const timerRef = useRef(null);

  const copy = useCallback(
    async (key, text) => {
      if (!text && text !== 0) return false;
      const str = String(text);

      let success = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(str);
          success = true;
        } else {
          // Fallback using textarea execCommand
          const textarea = document.createElement('textarea');
          textarea.value = str;
          textarea.style.position = 'fixed';
          textarea.style.left = '-999999px';
          textarea.style.top = '-999999px';
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          success = document.execCommand('copy');
          document.body.removeChild(textarea);
        }
      } catch (err) {
        console.warn('Clipboard copy failed:', err);
        success = false;
      }

      if (success) {
        if (timerRef.current) clearTimeout(timerRef.current);
        setCopiedKey(key);
        timerRef.current = setTimeout(() => {
          setCopiedKey(null);
        }, timeout);
      }

      return success;
    },
    [timeout]
  );

  return { copiedKey, copy };
}
