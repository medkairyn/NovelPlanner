import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Character } from '../types';

interface AddPlotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (plot: {
    title: string;
    description: string;
    characterIds: string[];
  }) => void;
  characters: Character[];
}

export function AddPlotModal({ isOpen, onClose, onAdd, characters }: AddPlotModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [characterIds, setCharacterIds] = useState<string[]>([]);

  const handleCharacterToggle = (characterId: string) => {
    setCharacterIds((prev) =>
      prev.includes(characterId)
        ? prev.filter((id) => id !== characterId)
        : [...prev, characterId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd({
        title,
        description,
        characterIds,
      });
      setTitle('');
      setDescription('');
      setCharacterIds([]);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl">Add New Plot Point</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block mb-2">
              Plot Name *
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter plot point name"
              required
            />
          </div>

          {/* Characters Involved */}
          <div>
            <label className="block mb-2">Characters Involved</label>
            <div className="border border-gray-300 rounded-lg max-h-48 overflow-y-auto">
              {characters.length === 0 ? (
                <p className="text-sm text-gray-500 p-4">
                  No characters available. Add characters first.
                </p>
              ) : (
                <div className="p-2">
                  {characters.map((character) => (
                    <label
                      key={character.id}
                      className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={characterIds.includes(character.id)}
                        onChange={() => handleCharacterToggle(character.id)}
                        className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="flex items-center gap-2 flex-1">
                        <span>{character.name}</span>
                        {character.role && (
                          <span className="text-sm text-gray-500">({character.role})</span>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>
            {characterIds.length > 0 && (
              <p className="text-sm text-gray-600 mt-2">
                {characterIds.length} character{characterIds.length > 1 ? 's' : ''} selected
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block mb-2">
              Description *
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Describe what happens in this plot point..."
              required
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Add Plot Point
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
