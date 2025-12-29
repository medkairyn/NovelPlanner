import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Character } from '../types';

interface AddOrganizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (organization: {
    name: string;
    type: string;
    leaderId?: string;
    memberIds: string[];
    description?: string;
  }) => void;
  characters: Character[];
}

const ORGANIZATION_TYPES = [
  'Perusahaan',
  'Kelompok',
  'Pemerintahan',
  'Militer',
  'Organisasi Kriminal',
  'Keagamaan',
  'Pendidikan',
  'Keluarga',
  'Guild',
  'Suku',
  'Other',
];

export function AddOrganizationModal({ isOpen, onClose, onAdd, characters }: AddOrganizationModalProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [leaderId, setLeaderId] = useState('');
  const [memberIds, setMemberIds] = useState<string[]>([]);
  const [description, setDescription] = useState('');

  const handleMemberToggle = (characterId: string) => {
    setMemberIds((prev) =>
      prev.includes(characterId)
        ? prev.filter((id) => id !== characterId)
        : [...prev, characterId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd({
        name,
        type,
        leaderId: leaderId || undefined,
        memberIds,
        description,
      });
      setName('');
      setType('');
      setLeaderId('');
      setMemberIds([]);
      setDescription('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl">Add New Organization</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block mb-2">
              Organization Name *
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter organization name"
              required
            />
          </div>

          {/* Type */}
          <div>
            <label htmlFor="type" className="block mb-2">
              Jenis Organisasi
            </label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="">Select type...</option>
              {ORGANIZATION_TYPES.map((typeOption) => (
                <option key={typeOption} value={typeOption}>
                  {typeOption}
                </option>
              ))}
            </select>
          </div>

          {/* Leader */}
          <div>
            <label htmlFor="leader" className="block mb-2">
              Ketua
            </label>
            <select
              id="leader"
              value={leaderId}
              onChange={(e) => setLeaderId(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="">Select leader...</option>
              {characters.map((character) => (
                <option key={character.id} value={character.id}>
                  {character.name}
                </option>
              ))}
            </select>
            {characters.length === 0 && (
              <p className="text-sm text-gray-500 mt-1">
                No characters available. Add characters first.
              </p>
            )}
          </div>

          {/* Members */}
          <div>
            <label className="block mb-2">Anggota</label>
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
                        checked={memberIds.includes(character.id)}
                        onChange={() => handleMemberToggle(character.id)}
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
            {memberIds.length > 0 && (
              <p className="text-sm text-gray-600 mt-2">
                {memberIds.length} member{memberIds.length > 1 ? 's' : ''} selected
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block mb-2">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Organization description, purpose, history..."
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
              Add Organization
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
