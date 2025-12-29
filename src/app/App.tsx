import React, { useState, useEffect } from 'react';
import { Novel } from './types';
import { NovelList } from './components/NovelList';
import { NovelDetail } from './components/NovelDetail';
import { AddNovelModal } from './components/AddNovelModal';
import * as novelsApi from './api/novels';
import { testSupabaseConnection } from './utils/testSupabase';

export default function App() {
  const [novels, setNovels] = useState<Novel[]>([]);
  const [selectedNovelId, setSelectedNovelId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [useLocalStorage, setUseLocalStorage] = useState(false);

  // Load novels from Supabase on mount
  useEffect(() => {
    initializeApp();
  }, []);

  // Save to localStorage when using fallback
  useEffect(() => {
    if (useLocalStorage && novels.length > 0) {
      localStorage.setItem('novels', JSON.stringify(novels));
    }
  }, [novels, useLocalStorage]);

  const initializeApp = async () => {
    // Test connection first
    const isConnected = await testSupabaseConnection();
    console.log('Supabase connection test result:', isConnected);
    
    if (!isConnected) {
      console.warn('Supabase not available, falling back to localStorage');
      setUseLocalStorage(true);
      loadNovelsFromLocalStorage();
    } else {
      // Load novels from Supabase
      await loadNovels();
    }
  };

  const loadNovelsFromLocalStorage = () => {
    setIsLoading(true);
    const stored = localStorage.getItem('novels');
    if (stored) {
      try {
        const parsedNovels = JSON.parse(stored);
        setNovels(parsedNovels);
      } catch (error) {
        console.error('Error parsing localStorage data:', error);
        setNovels([]);
      }
    }
    setIsLoading(false);
  };

  const loadNovels = async () => {
    setIsLoading(true);
    const data = await novelsApi.getAllNovels();
    setNovels(data);
    setIsLoading(false);
  };

  const handleAddNovel = async (novelData: {
    title: string;
    genre: string;
    synopsis: string;
    coverImage?: string;
  }) => {
    if (useLocalStorage) {
      // Use localStorage
      const newNovel: Novel = {
        id: Date.now().toString(),
        title: novelData.title,
        genre: novelData.genre,
        synopsis: novelData.synopsis,
        coverImage: novelData.coverImage || '',
        createdAt: new Date().toISOString(),
        characters: [],
        plotPoints: [],
        locations: [],
        organizations: [],
        references: '',
      };
      setNovels([...novels, newNovel]);
    } else {
      // Use Supabase
      const newNovel = await novelsApi.createNovel(novelData);
      if (newNovel) {
        setNovels([...novels, newNovel]);
      }
    }
  };

  const handleUpdateNovel = async (updatedNovel: Novel) => {
    if (useLocalStorage) {
      // Use localStorage
      setNovels(novels.map((novel) => (novel.id === updatedNovel.id ? updatedNovel : novel)));
    } else {
      // Use Supabase
      const result = await novelsApi.updateNovel(updatedNovel.id, updatedNovel);
      if (result) {
        setNovels(novels.map((novel) => (novel.id === updatedNovel.id ? updatedNovel : novel)));
      }
    }
  };

  const handleSelectNovel = (novelId: string) => {
    setSelectedNovelId(novelId);
  };

  const handleBackToList = () => {
    setSelectedNovelId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {selectedNovelId ? (
        <NovelDetail
          novel={novels.find((novel) => novel.id === selectedNovelId) as Novel}
          onBack={handleBackToList}
          onUpdateNovel={handleUpdateNovel}
        />
      ) : (
        <NovelList
          novels={novels}
          onAddNovel={() => setIsAddModalOpen(true)}
          onSelectNovel={handleSelectNovel}
        />
      )}

      <AddNovelModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddNovel}
      />
    </div>
  );
}