'use client';

import { Editor } from '@monaco-editor/react';
import { useState } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface MonacoEditorWrapperProps {
  language: 'python' | 'javascript' | 'java' | 'cpp';
  value: string;
  onChange: (value: string | undefined) => void;
  readOnly?: boolean;
  height?: string;
}

const languageConfig = {
  python: {
    defaultValue: '# Write your Python solution here\n\ndef solution():\n    pass\n',
    monacoLanguage: 'python'
  },
  javascript: {
    defaultValue: '// Write your JavaScript solution here\n\nfunction solution() {\n    \n}\n',
    monacoLanguage: 'javascript'
  },
  java: {
    defaultValue: '// Write your Java solution here\n\npublic class Solution {\n    public void solution() {\n        \n    }\n}\n',
    monacoLanguage: 'java'
  },
  cpp: {
    defaultValue: '// Write your C++ solution here\n\n#include <iostream>\nusing namespace std;\n\nvoid solution() {\n    \n}\n',
    monacoLanguage: 'cpp'
  }
};

export default function MonacoEditorWrapper({
  language,
  value,
  onChange,
  readOnly = false,
  height = '500px'
}: MonacoEditorWrapperProps) {
  const [isEditorReady, setIsEditorReady] = useState(false);

  const handleEditorDidMount = () => {
    setIsEditorReady(true);
  };

  return (
    <div className="relative focus-mode overflow-hidden">
      {!isEditorReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface z-10">
          <LoadingSpinner size="md" />
        </div>
      )}
      <Editor
        height={height}
        language={languageConfig[language].monacoLanguage}
        value={value}
        onChange={onChange}
        onMount={handleEditorDidMount}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: 'JetBrains Mono, monospace',
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          wordWrap: 'on',
          readOnly: readOnly,
          padding: { top: 16, bottom: 16 },
          suggestOnTriggerCharacters: true,
          quickSuggestions: true,
          formatOnPaste: true,
          formatOnType: true,
          scrollbar: {
            vertical: 'visible',
            horizontal: 'visible',
            useShadows: false,
            verticalScrollbarSize: 10,
            horizontalScrollbarSize: 10
          }
        }}
      />
    </div>
  );
}

export { languageConfig };
