import React from 'react';
import { Plus, Building2, User, Users } from 'lucide-react';
import { Organization, Character } from '../types';

interface OrganizationTabProps {
  organizations: Organization[];
  characters: Character[];
  onAddOrganization: () => void;
}

export function OrganizationTab({ organizations, characters, onAddOrganization }: OrganizationTabProps) {
  const getCharacterName = (characterId: string) => {
    const character = characters.find((c) => c.id === characterId);
    return character ? character.name : 'Unknown';
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl">Organizations</h3>
        <button
          onClick={onAddOrganization}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Organization
        </button>
      </div>

      {organizations.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Building2 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p>No organizations yet. Start by adding your first organization!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {organizations.map((org) => (
            <div
              key={org.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-3 mb-4">
                <Building2 className="w-6 h-6 text-blue-500 mt-1" />
                <div className="flex-1">
                  <h4 className="mb-1">{org.name}</h4>
                  {org.type && (
                    <span className="inline-block px-2 py-1 text-sm bg-blue-100 text-blue-700 rounded">
                      {org.type}
                    </span>
                  )}
                </div>
              </div>

              {org.description && (
                <p className="text-sm text-gray-600 mb-4">{org.description}</p>
              )}

              {/* Leader */}
              {org.leaderId && (
                <div className="mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Ketua:</span>
                    <span className="font-medium">{getCharacterName(org.leaderId)}</span>
                  </div>
                </div>
              )}

              {/* Members */}
              {org.memberIds.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Anggota ({org.memberIds.length}):</span>
                  </div>
                  <div className="flex flex-wrap gap-2 ml-6">
                    {org.memberIds.map((memberId) => (
                      <span
                        key={memberId}
                        className="px-2 py-1 text-sm bg-gray-100 text-gray-700 rounded"
                      >
                        {getCharacterName(memberId)}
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
