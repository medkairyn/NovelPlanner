import React from 'react';
import { Plus, BookOpen } from 'lucide-react';
import { Novel } from '../types';

interface NovelListProps {
  novels: Novel[];
  onAddNovel: () => void;
  onSelectNovel: (novelId: string) => void;
}

export function NovelList({ novels, onAddNovel, onSelectNovel }: NovelListProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">My Novels</h1>
              <p className="text-gray-600">Manage and plan your novel projects</p>
            </div>
            <button
              onClick={onAddNovel}
              className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md"
            >
              <Plus className="w-5 h-5" />
              Add Novel
            </button>
          </div>
        </div>
      </div>

      {/* Novel Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {novels.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <BookOpen className="w-24 h-24 mx-auto mb-6 text-gray-300" />
            <h2 className="text-2xl mb-3">No novels yet</h2>
            <p className="text-gray-600 mb-6">
              Start your creative journey by adding your first novel!
            </p>
            <button
              onClick={onAddNovel}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add Your First Novel
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {novels.map((novel) => (
              <div
                key={novel.id}
                onClick={() => onSelectNovel(novel.id)}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow cursor-pointer group"
              >
                {/* Cover Image */}
                <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center overflow-hidden">
                  {novel.coverImage ? (
                    <img
                      src={novel.coverImage}
                      alt={novel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <BookOpen className="w-24 h-24 text-gray-300" />
                  )}
                </div>

                {/* Novel Info */}
                <div className="p-4">
                  <h3 className="mb-1 line-clamp-1">{novel.title}</h3>
                  {novel.genre && (
                    <p className="text-sm text-blue-600 mb-2">{novel.genre}</p>
                  )}
                  {novel.synopsis && (
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {novel.synopsis}
                    </p>
                  )}
                  
                  {/* Stats */}
                  <div className="flex gap-4 mt-3 text-sm text-gray-500">
                    <span>{novel.characters.length} characters</span>
                    <span>{novel.plotPoints.length} plots</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}