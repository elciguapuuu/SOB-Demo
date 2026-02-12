import React, { useState } from 'react';
import { Participant, Gender, Language, Role, ShirtSize } from '../types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Trash2 } from 'lucide-react';

import { Translation } from '../translations';

interface ParticipantCardProps {
  participant: Participant;
  onChange: (updated: Participant) => void;
  onRemove: () => void;
  index: number;
  errors: Record<string, string>;
  t: Translation;
}

export const ParticipantCard: React.FC<ParticipantCardProps> = ({ participant, onChange, onRemove, index, errors, t }) => {
  const [isCustomDistance, setIsCustomDistance] = useState(
    !['500m', '1km', '2km', '5km'].includes(participant.torchDetails?.distance || '') && 
    !!participant.torchDetails?.distance
  );

  const toggleRole = (role: Role) => {
    const roles = participant.roles.includes(role)
      ? participant.roles.filter(r => r !== role)
      : [...participant.roles, role];
    onChange({ ...participant, roles });
  };

  const getError = (field: string) => errors[`participant_${participant.id}_${field}`];

  const getRoleLabel = (role: Role) => {
    switch(role) {
      case 'Oath': return t.roleOath;
      case 'Flag': return t.roleFlag;
      case 'Torch': return t.roleTorch;
      default: return role;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-6 relative">
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-xl font-bold text-red-900">{t.participant} #{index + 1}</h4>
        <button 
          onClick={onRemove}
          className="text-red-500 hover:text-red-700 p-2"
          aria-label={t.removeParticipant}
        >
          <Trash2 size={24} />
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        {['athlete', 'coach'].map((type) => (
          <label key={type} className={`flex-1 cursor-pointer rounded-lg border-2 p-4 text-center text-lg font-bold transition-all ${
            participant.type === type 
              ? 'border-red-600 bg-red-50 text-red-800' 
              : 'border-gray-200 hover:border-red-300'
          }`}>
            <input 
              type="radio" 
              name={`type-${index}`} 
              className="sr-only" 
              checked={participant.type === type}
              onChange={() => onChange({ ...participant, type: type as 'athlete' | 'coach' })}
            />
            {type === 'athlete' ? t.athlete : t.coach}
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
          label={t.firstName}
          value={participant.firstName} 
          onChange={e => onChange({ ...participant, firstName: e.target.value })} 
          error={getError('firstName')}
        />
        <Input 
          label={t.lastName}
          value={participant.lastName} 
          onChange={e => onChange({ ...participant, lastName: e.target.value })} 
          error={getError('lastName')}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="flex flex-col gap-2 mb-4">
          <label className="block text-sm font-bold text-gray-700">{t.dob}</label>
          <input 
            type="date" 
            className={`w-full h-14 rounded-lg border-2 px-3 text-lg ${
                getError('dateOfBirth') ? 'border-red-500' : 'border-gray-300'
            }`}
            value={participant.dateOfBirth} 
            onChange={e => onChange({ ...participant, dateOfBirth: e.target.value })} 
          />
          {getError('dateOfBirth') && <span className="text-red-600 font-medium text-sm">{getError('dateOfBirth')}</span>}
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">{t.gender}</label>
          <select 
            className="w-full h-14 rounded-lg border-2 border-gray-300 px-3 text-lg"
            value={participant.gender}
            onChange={e => onChange({ ...participant, gender: e.target.value as Gender })}
          >
            <option value="M">{t.male}</option>
            <option value="F">{t.female}</option>
            <option value="X">{t.other}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">{t.language}</label>
          <select 
            className="w-full h-14 rounded-lg border-2 border-gray-300 px-3 text-lg"
            value={participant.language}
            onChange={e => onChange({ ...participant, language: e.target.value as Language })}
          >
            <option value="NL">{t.dutch}</option>
            <option value="FR">{t.french}</option>
            <option value="DE">{t.german}</option>
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-lg font-bold text-gray-800 mb-2">{t.specialRoles}</label>
        <div className="flex flex-wrap gap-2 mb-4">
          {(['Oath', 'Flag', 'Torch'] as Role[]).map(role => (
            <button
              key={role}
              type="button"
              onClick={() => toggleRole(role)}
              className={`px-4 py-2 rounded-full border-2 font-bold transition-colors ${
                participant.roles.includes(role)
                  ? 'bg-yellow-100 border-yellow-500 text-yellow-900'
                  : 'bg-white border-gray-300 text-gray-600 hover:border-yellow-300'
              }`}
            >
              {getRoleLabel(role)}
            </button>
          ))}
        </div>
        {getError('roles') && <p className="text-red-600 text-sm mt-1 font-medium">{getError('roles')}</p>}
        
        {/* Torch Distance Selection */}
        {participant.roles.includes('Torch') && (
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500 mt-2 animate-fade-in">
                <label className="block text-sm font-bold text-red-900 mb-2">{t.desiredDistance}</label>
                <div className="flex gap-2 flex-wrap mb-2">
                    {['500m', '1km', '2km', '5km'].map((dist) => (
                        <button
                            key={dist}
                            type="button"
                            onClick={() => {
                                setIsCustomDistance(false);
                                onChange({ 
                                    ...participant, 
                                    torchDetails: { distance: dist } 
                                });
                            }}
                            className={`px-3 py-1 rounded text-sm font-bold transition-all ${
                                !isCustomDistance && participant.torchDetails?.distance === dist
                                ? 'bg-red-600 text-white shadow-md'
                                : 'bg-white text-red-800 border border-red-200 hover:bg-red-100'
                            }`}
                        >
                            {dist}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={() => {
                            setIsCustomDistance(true);
                            onChange({ 
                                ...participant, 
                                torchDetails: { distance: '' } 
                            });
                        }}
                        className={`px-3 py-1 rounded text-sm font-bold transition-all ${
                            isCustomDistance
                            ? 'bg-red-600 text-white shadow-md'
                            : 'bg-white text-red-800 border border-red-200 hover:bg-red-100'
                        }`}
                    >
                        {t.custom}
                    </button>
                </div>
                
                {isCustomDistance && (
                    <div className="mt-2 animate-fade-in">
                         <label className="block text-xs font-semibold text-red-800 mb-1">{t.customDistance}</label>
                         <Input
                            placeholder="e.g. 100m, 3km..."
                            value={participant.torchDetails?.distance || ''}
                            onChange={(e) => onChange({
                                ...participant,
                                torchDetails: { distance: e.target.value }
                            })}
                            className="h-10 text-base"
                         />
                    </div>
                )}

                 {getError('torchDistance') && <p className="text-red-600 text-sm mt-1 font-medium">{getError('torchDistance')}</p>}
            </div>
        )}
      </div>

      <div>
        <label className="block text-lg font-bold text-gray-800 mb-2">{t.shirtSize}</label>
        <div className="flex flex-wrap gap-2">
          {(['S', 'M', 'L', 'XL', 'XXL'] as ShirtSize[]).map(size => (
            <button
              key={size}
              type="button"
              onClick={() => onChange({ ...participant, shirtSize: size })}
              className={`w-12 h-12 rounded-lg border-2 font-bold transition-all ${
                participant.shirtSize === size
                  ? 'bg-red-600 border-red-600 text-white'
                  : 'bg-white border-gray-300 text-gray-600 hover:border-red-400'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
