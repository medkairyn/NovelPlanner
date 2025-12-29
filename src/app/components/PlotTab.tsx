import React from 'react';
import { Plus, ChartLine, User } from 'lucide-react';
import { PlotPoint, Character } from '../types';

interface PlotTabProps {
  plotPoints: PlotPoint[];
  characters: Character[];
  onAddPlot: () => void;
}

export function PlotTab({ plotPoints, characters, onAddPlot }: PlotTabProps) {
  const getCharacterName = (characterId: string) => {
    const character = characters.find((c) => c.id === characterId);
    return character ? character.name : 'Unknown';
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl">Plot Points</h3>
        <button
          onClick={onAddPlot}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Plot Point
        </button>
      </div>

      {plotPoints.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <ChartLine className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p>No plot points yet. Start planning your story!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {plotPoints.map((plot, index) => (
            <div
              key={plot.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              {/* Plot Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-500 text-white rounded-full flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h4 className="mb-2">{plot.title}</h4>
                  <p className="text-gray-600">{plot.description}</p>
                </div>
              </div>

              {/* Characters Involved */}
              {plot.characterIds.length > 0 && (
                <div className="ml-14">
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Characters ({plot.characterIds.length}):</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {plot.characterIds.map((characterId) => (
                      <span
                        key={characterId}
                        className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full"
                      >
                        {getCharacterName(characterId)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
