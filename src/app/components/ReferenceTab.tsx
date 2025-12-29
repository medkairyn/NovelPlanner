import React, { useState, useEffect } from 'react';
import { Save, FileText } from 'lucide-react';

interface ReferenceTabProps {
  references: string;
  onSaveReferences: (references: string) => void;
}

export function ReferenceTab({ references, onSaveReferences }: ReferenceTabProps) {
  const [text, setText] = useState(references);
  const [isSaved, setIsSaved] = useState(true);

  useEffect(() => {
    setText(references);
  }, [references]);

  useEffect(() => {
    setIsSaved(text === references);
  }, [text, references]);

  const handleSave = () => {
    onSaveReferences(text);
    setIsSaved(true);
  };

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-sm">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-gray-600" />
            <h3 className="text-xl">References & Notes</h3>
          </div>
          <button
            onClick={handleSave}
            disabled={isSaved}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              isSaved
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            <Save className="w-4 h-4" />
            {isSaved ? 'Saved' : 'Save Changes'}
          </button>
        </div>
        
        <div className="p-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-96 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Write your references, notes, research, or any additional information here..."
          />
          <p className="text-sm text-gray-500 mt-2">
            Use this space to keep track of references, world-building notes, or any other information related to your novel.
          </p>
        </div>
      </div>
    </div>
  );
}