import { useState, useRef } from 'react';
import { HiClipboardCopy, HiCheckCircle } from 'react-icons/hi';

export default function CodeBlock({ code, language = 'javascript' }) {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block relative group my-4">
      {/* Language badge + Copy button */}
      <div className="flex items-center justify-between px-4 py-2 bg-dark-800 border-b border-dark-700">
        <span className="text-xs font-mono text-primary-400 uppercase">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-dark-400 hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <HiCheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-green-500">Copied!</span>
            </>
          ) : (
            <>
              <HiClipboardCopy className="w-4 h-4" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <pre className="p-4 overflow-x-auto text-sm leading-relaxed">
        <code ref={codeRef} className={`language-${language} text-dark-200`}>
          {code}
        </code>
      </pre>
    </div>
  );
}
