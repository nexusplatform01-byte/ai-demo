'use client';

import React from 'react';
import { FileItem } from '@/lib/store';
import { Plus, Trash2 } from 'lucide-react';

interface FileTreeProps {
  files: FileItem[];
  currentFile: FileItem | null;
  onFileSelect: (file: FileItem) => void;
  onFileDelete: (fileName: string) => void;
  onFileAdd: () => void;
}

export function FileTree({ files, currentFile, onFileSelect, onFileDelete, onFileAdd }: FileTreeProps) {
  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith('.html')) return '🌐';
    if (fileName.endsWith('.css')) return '🎨';
    if (fileName.endsWith('.js') || fileName.endsWith('.jsx')) return '📜';
    if (fileName.endsWith('.ts') || fileName.endsWith('.tsx')) return '📘';
    if (fileName.endsWith('.vue')) return '💚';
    if (fileName.endsWith('.svelte')) return '🔥';
    if (fileName.endsWith('.json')) return '📋';
    return '📄';
  };

  return (
    <div className="h-full bg-gray-900 text-gray-100 flex flex-col">
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        <h3 className="font-semibold">Files</h3>
        <button
          onClick={onFileAdd}
          className="p-1 hover:bg-gray-800 rounded transition-colors"
          title="Add new file"
        >
          <Plus size={18} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {files.length === 0 ? (
          <div className="p-4 text-gray-400 text-sm text-center">
            No files yet. Add a file to get started.
          </div>
        ) : (
          <div className="py-2">
            {files.map((file) => (
              <div
                key={file.name}
                className={`flex items-center justify-between px-4 py-2 cursor-pointer hover:bg-gray-800 transition-colors ${
                  currentFile?.name === file.name ? 'bg-gray-800 border-l-2 border-blue-500' : ''
                }`}
                onClick={() => onFileSelect(file)}
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span className="text-lg">{getFileIcon(file.name)}</span>
                  <span className="text-sm truncate">{file.name}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onFileDelete(file.name);
                  }}
                  className="p-1 hover:bg-gray-700 rounded transition-colors opacity-0 group-hover:opacity-100"
                  title="Delete file"
                >
                  <Trash2 size={14} className="text-red-400" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
