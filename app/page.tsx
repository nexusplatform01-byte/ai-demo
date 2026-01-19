'use client';

import React, { useState } from 'react';
import { useBuilderStore } from '@/lib/store';
import { getFrameworkById } from '@/lib/frameworks';
import { Integration } from '@/lib/integrations';
import { FrameworkSelector } from '@/components/templates/FrameworkSelector';
import { IntegrationSelector } from '@/components/templates/IntegrationSelector';
import { FileTree } from '@/components/editor/FileTree';
import { CodeEditor } from '@/components/editor/CodeEditor';
import { Preview } from '@/components/editor/Preview';
import { AIChat } from '@/components/editor/AIChat';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { 
  Code, 
  Eye, 
  Puzzle, 
  Sparkles,
  Download
} from 'lucide-react';

export default function Home() {
  const {
    currentProject,
    currentFile,
    showPreview,
    setCurrentProject,
    setCurrentFile,
    setShowPreview,
    addFile,
    updateFile,
    deleteFile,
  } = useBuilderStore();

  const [showIntegrations, setShowIntegrations] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [showNewFileDialog, setShowNewFileDialog] = useState(false);

  const handleFrameworkSelect = (frameworkId: string) => {
    const framework = getFrameworkById(frameworkId);
    if (!framework) return;

    const files = framework.template();
    const project = {
      id: Date.now().toString(),
      name: `${framework.name} Project`,
      framework: framework.name,
      files,
      createdAt: new Date(),
    };

    setCurrentProject(project);
    setCurrentFile(files[0]);
  };

  const handleIntegrationSelect = (integration: Integration) => {
    const code = integration.code();
    const fileName = `${integration.id}.js`;
    
    addFile({
      name: fileName,
      content: code,
      language: 'javascript',
    });
  };

  const handleAddFile = () => {
    if (!newFileName.trim()) return;

    const getLanguage = (fileName: string) => {
      if (fileName.endsWith('.html')) return 'html';
      if (fileName.endsWith('.css')) return 'css';
      if (fileName.endsWith('.js') || fileName.endsWith('.jsx')) return 'javascript';
      if (fileName.endsWith('.ts') || fileName.endsWith('.tsx')) return 'typescript';
      if (fileName.endsWith('.json')) return 'json';
      return 'plaintext';
    };

    const newFile = {
      name: newFileName,
      content: '',
      language: getLanguage(newFileName),
    };

    addFile(newFile);
    setCurrentFile(newFile);
    setNewFileName('');
    setShowNewFileDialog(false);
  };

  const handleCodeGenerated = (code: string) => {
    if (currentFile) {
      updateFile(currentFile.name, code);
    } else {
      const newFile = {
        name: 'generated.html',
        content: code,
        language: 'html',
      };
      addFile(newFile);
      setCurrentFile(newFile);
    }
  };

  const handleExport = () => {
    if (!currentProject) return;

    const zip = currentProject.files.map(file => ({
      name: file.name,
      content: file.content,
    }));

    const dataStr = JSON.stringify(zip, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `${currentProject.name.toLowerCase().replace(/\s+/g, '-')}-files.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  if (!currentProject) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Code className="text-blue-600" size={48} />
              <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                AI Website Builder
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Build websites and web applications with any framework, powered by AI.
              Just like Replit, but with universal framework support and intelligent code generation.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-center mb-6">
              Choose Your Framework
            </h2>
            <FrameworkSelector onSelect={handleFrameworkSelect} />
          </div>

          <div className="text-center mt-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="p-6">
                <div className="text-4xl mb-3">🤖</div>
                <h3 className="font-semibold mb-2">AI-Powered</h3>
                <p className="text-gray-600 text-sm">
                  Generate code with natural language descriptions
                </p>
              </div>
              <div className="p-6">
                <div className="text-4xl mb-3">⚡</div>
                <h3 className="font-semibold mb-2">Multiple Frameworks</h3>
                <p className="text-gray-600 text-sm">
                  React, Vue, Svelte, Angular, Next.js, and more
                </p>
              </div>
              <div className="p-6">
                <div className="text-4xl mb-3">🔌</div>
                <h3 className="font-semibold mb-2">Easy Integrations</h3>
                <p className="text-gray-600 text-sm">
                  Add databases, auth, APIs, and services instantly
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Code className="text-blue-600" size={24} />
              <h1 className="text-xl font-bold">{currentProject.name}</h1>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
              {currentProject.framework}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAI(!showAI)}
            >
              <Sparkles size={18} className="mr-2" />
              AI Assistant
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowIntegrations(true)}
            >
              <Puzzle size={18} className="mr-2" />
              Integrations
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowPreview(!showPreview)}
            >
              <Eye size={18} className="mr-2" />
              {showPreview ? 'Hide' : 'Show'} Preview
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
            >
              <Download size={18} className="mr-2" />
              Export
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-64 border-r border-gray-200">
          <FileTree
            files={currentProject.files}
            currentFile={currentFile}
            onFileSelect={setCurrentFile}
            onFileDelete={deleteFile}
            onFileAdd={() => setShowNewFileDialog(true)}
          />
        </div>

        <div className="flex-1 flex">
          <div className={showPreview ? 'w-1/2' : 'w-full'}>
            {currentFile ? (
              <div className="h-full flex flex-col">
                <div className="bg-gray-800 text-white px-4 py-2 text-sm">
                  {currentFile.name}
                </div>
                <div className="flex-1">
                  <CodeEditor
                    value={currentFile.content}
                    onChange={(value) => updateFile(currentFile.name, value)}
                    language={currentFile.language}
                  />
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                Select a file to edit
              </div>
            )}
          </div>

          {showPreview && (
            <div className="w-1/2 border-l border-gray-200">
              <Preview
                files={currentProject.files}
                onRefresh={() => {}}
              />
            </div>
          )}
        </div>

        {showAI && (
          <div className="w-96 border-l border-gray-200">
            <AIChat
              framework={currentProject.framework}
              files={currentProject.files}
              onCodeGenerated={handleCodeGenerated}
            />
          </div>
        )}
      </div>

      {showIntegrations && (
        <IntegrationSelector
          onSelect={handleIntegrationSelect}
          onClose={() => setShowIntegrations(false)}
        />
      )}

      {showNewFileDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-xl font-semibold mb-4">Add New File</h3>
            <Input
              label="File Name"
              placeholder="e.g., styles.css, script.js"
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddFile()}
              autoFocus
            />
            <div className="flex gap-2 mt-6">
              <Button onClick={handleAddFile} className="flex-1">
                Add File
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowNewFileDialog(false);
                  setNewFileName('');
                }}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
