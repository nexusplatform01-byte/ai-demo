'use client';

import React, { useEffect, useRef } from 'react';
import { FileItem } from '@/lib/store';
import { RefreshCw } from 'lucide-react';

interface PreviewProps {
  files: FileItem[];
  onRefresh: () => void;
}

export function Preview({ files, onRefresh }: PreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const updatePreview = () => {
    if (!iframeRef.current) return;

    const htmlFile = files.find(f => f.name.endsWith('.html') || f.name === 'index.html');
    let htmlContent = htmlFile?.content || '<html><body><h1>No HTML file found</h1></body></html>';

    const cssFiles = files.filter(f => f.name.endsWith('.css'));
    const jsFiles = files.filter(f => f.name.endsWith('.js') || f.name.endsWith('.jsx'));

    const cssContent = cssFiles.map(f => `<style>${f.content}</style>`).join('\n');
    const jsContent = jsFiles.map(f => `<script type="module">${f.content}</script>`).join('\n');

    if (!htmlContent.includes('</head>')) {
      htmlContent = htmlContent.replace('<head>', `<head>\n${cssContent}\n`);
      htmlContent = htmlContent.replace('</body>', `${jsContent}\n</body>`);
    } else {
      htmlContent = htmlContent.replace('</head>', `${cssContent}\n</head>`);
      htmlContent = htmlContent.replace('</body>', `${jsContent}\n</body>`);
    }

    const iframe = iframeRef.current;
    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;

    if (iframeDoc) {
      iframeDoc.open();
      iframeDoc.write(htmlContent);
      iframeDoc.close();
    }
  };

  useEffect(() => {
    updatePreview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files]);

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gray-50">
        <h3 className="font-semibold text-gray-700">Preview</h3>
        <button
          onClick={() => {
            onRefresh();
            updatePreview();
          }}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Refresh preview"
        >
          <RefreshCw size={18} className="text-gray-600" />
        </button>
      </div>
      <div className="flex-1">
        <iframe
          ref={iframeRef}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin"
          title="Preview"
        />
      </div>
    </div>
  );
}
