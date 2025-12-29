import React from 'react';
import { Plus, User } from 'lucide-react';
import { Character } from '../types';

interface CharacterTabProps {
  characters: Character[];
  onAddCharacter: () => void;
}

export function CharacterTab({ characters, onAddCharacter }: CharacterTabProps) {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl">Characters</h3>
        <button
          onClick={onAddCharacter}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Character
        </button>
      </div>

      {characters.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <User className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p>No characters yet. Start by adding your first character!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {characters.map((character) => (
            <div
              key={character.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                {character.photo ? (
                  <img
                    src={character.photo}
                    alt={character.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-24 h-24 text-gray-300" />
                )}
              </div>
              <div className="p-4">
                <h4 className="mb-1">{character.name}</h4>
                {character.role && (
                  <p className="text-sm text-blue-600 mb-2">{character.role}</p>
                )}
                {character.age && (
                  <p className="text-sm text-gray-600 mb-2">Age: {character.age}</p>
                )}
                {character.description && (
                  <p className="text-sm text-gray-600 line-clamp-3">
                    {character.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
