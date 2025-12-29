import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Users, MapPin, ChartLine, Building2, FileText } from 'lucide-react';
import { Novel, Character, PlotPoint, Organization } from '../types';
import { CharacterTab } from './CharacterTab';
import { AddCharacterModal } from './AddCharacterModal';
import { PlotTab } from './PlotTab';
import { AddPlotModal } from './AddPlotModal';
import { OrganizationTab } from './OrganizationTab';
import { AddOrganizationModal } from './AddOrganizationModal';
import { ReferenceTab } from './ReferenceTab';

interface NovelDetailProps {
  novel: Novel;
  onBack: () => void;
  onUpdateNovel: (novel: Novel) => void;
}

type TabType = 'overview' | 'characters' | 'plot' | 'organizations' | 'locations' | 'references';

export function NovelDetail({ novel, onBack, onUpdateNovel }: NovelDetailProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [isAddCharacterModalOpen, setIsAddCharacterModalOpen] = useState(false);
  const [isAddPlotModalOpen, setIsAddPlotModalOpen] = useState(false);
  const [isAddOrganizationModalOpen, setIsAddOrganizationModalOpen] = useState(false);

  const handleAddCharacter = (characterData: {
    name: string;
    role: string;
    age?: string;
    description?: string;
    photo?: string;
  }) => {
    const newCharacter: Character = {
      id: Date.now().toString(),
      ...characterData,
    };

    const updatedNovel = {
      ...novel,
      characters: [...novel.characters, newCharacter],
    };

    onUpdateNovel(updatedNovel);
  };

  const handleAddPlot = (plotData: {
    title: string;
    description: string;
    characterIds: string[];
  }) => {
    const newPlot: PlotPoint = {
      id: Date.now().toString(),
      ...plotData,
      order: novel.plotPoints.length,
    };

    const updatedNovel = {
      ...novel,
      plotPoints: [...novel.plotPoints, newPlot],
    };

    onUpdateNovel(updatedNovel);
  };

  const handleAddOrganization = (orgData: {
    name: string;
    type: string;
    leaderId?: string;
    memberIds: string[];
    description?: string;
  }) => {
    const newOrganization: Organization = {
      id: Date.now().toString(),
      ...orgData,
    };

    const updatedNovel = {
      ...novel,
      organizations: [...novel.organizations, newOrganization],
    };

    onUpdateNovel(updatedNovel);
  };

  const handleSaveReferences = (references: string) => {
    const updatedNovel = {
      ...novel,
      references,
    };
    onUpdateNovel(updatedNovel);
  };

  const tabs = [
    { id: 'overview' as TabType, label: 'Overview', icon: BookOpen },
    { id: 'characters' as TabType, label: 'Characters', icon: Users },
    { id: 'plot' as TabType, label: 'Plot', icon: ChartLine },
    { id: 'organizations' as TabType, label: 'Organizations', icon: Building2 },
    { id: 'locations' as TabType, label: 'Locations', icon: MapPin },
    { id: 'references' as TabType, label: 'References', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Novels
          </button>

          <div className="flex items-start gap-6">
            {novel.coverImage ? (
              <img
                src={novel.coverImage}
                alt={novel.title}
                className="w-32 h-48 object-cover rounded-lg shadow-md"
              />
            ) : (
              <div className="w-32 h-48 bg-gray-200 rounded-lg shadow-md flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-gray-400" />
              </div>
            )}

            <div className="flex-1">
              <h1 className="text-3xl mb-2">{novel.title}</h1>
              {novel.genre && (
                <p className="text-blue-600 mb-3">{novel.genre}</p>
              )}
              {novel.synopsis && (
                <p className="text-gray-600">{novel.synopsis}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-4 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto">
        {activeTab === 'overview' && (
          <div className="p-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl mb-4">Novel Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Title</label>
                  <p>{novel.title}</p>
                </div>
                {novel.genre && (
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Genre</label>
                    <p>{novel.genre}</p>
                  </div>
                )}
                {novel.synopsis && (
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Synopsis</label>
                    <p>{novel.synopsis}</p>
                  </div>
                )}
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Statistics</label>
                  <div className="flex gap-8 mt-2">
                    <div>
                      <span className="text-2xl">{novel.characters.length}</span>
                      <p className="text-sm text-gray-600">Characters</p>
                    </div>
                    <div>
                      <span className="text-2xl">{novel.plotPoints.length}</span>
                      <p className="text-sm text-gray-600">Plot Points</p>
                    </div>
                    <div>
                      <span className="text-2xl">{novel.locations.length}</span>
                      <p className="text-sm text-gray-600">Locations</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'characters' && (
          <CharacterTab
            characters={novel.characters}
            onAddCharacter={() => setIsAddCharacterModalOpen(true)}
          />
        )}

        {activeTab === 'plot' && (
          <PlotTab
            plotPoints={novel.plotPoints}
            characters={novel.characters}
            onAddPlot={() => setIsAddPlotModalOpen(true)}
          />
        )}

        {activeTab === 'organizations' && (
          <OrganizationTab
            organizations={novel.organizations}
            characters={novel.characters}
            onAddOrganization={() => setIsAddOrganizationModalOpen(true)}
          />
        )}

        {activeTab === 'locations' && (
          <div className="p-6">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center text-gray-500">
              <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p>Location management feature coming soon!</p>
            </div>
          </div>
        )}

        {activeTab === 'references' && (
          <ReferenceTab
            references={novel.references}
            onSaveReferences={handleSaveReferences}
          />
        )}
      </div>

      <AddCharacterModal
        isOpen={isAddCharacterModalOpen}
        onClose={() => setIsAddCharacterModalOpen(false)}
        onAdd={handleAddCharacter}
      />

      <AddPlotModal
        isOpen={isAddPlotModalOpen}
        onClose={() => setIsAddPlotModalOpen(false)}
        onAdd={handleAddPlot}
        characters={novel.characters}
      />

      <AddOrganizationModal
        isOpen={isAddOrganizationModalOpen}
        onClose={() => setIsAddOrganizationModalOpen(false)}
        onAdd={handleAddOrganization}
        characters={novel.characters}
      />
    </div>
  );
}