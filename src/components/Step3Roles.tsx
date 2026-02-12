import React from 'react';
import { Participant } from '../types';
import { ParticipantCard } from './ParticipantCard';
import { Button } from './ui/Button';
import { Plus } from 'lucide-react';

import { Translation } from '../translations';

interface Step3RolesProps {
  participants: Participant[];
  updateParticipants: (participants: Participant[]) => void;
  errors: Record<string, string>;
  t: Translation;
}

export const Step3Roles: React.FC<Step3RolesProps> = ({ participants, updateParticipants, errors, t }) => {
  const addParticipant = () => {
    const newParticipant: Participant = {
      id: crypto.randomUUID(),
      type: 'athlete',
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: 'M',
      language: 'NL',
      roles: [],
      shirtSize: 'M',
    };
    updateParticipants([...participants, newParticipant]);
  };

  const updateParticipant = (updated: Participant) => {
    updateParticipants(participants.map(p => p.id === updated.id ? updated : p));
  };

  const removeParticipant = (id: string) => {
    updateParticipants(participants.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-red-900 mb-6">{t.step3}</h2>
      <p className="text-gray-600 mb-4">{t.addParticipantDesc}</p>
      
      {participants.map((p, index) => (
        <ParticipantCard
          key={p.id}
          index={index}
          participant={p}
          onChange={updateParticipant}
          onRemove={() => removeParticipant(p.id)}
          errors={errors}
          t={t}
        />
      ))}

      <Button onClick={addParticipant} className="w-full flex gap-2 items-center" variant="outline">
        <Plus size={24} /> {t.addParticipantBtn}
      </Button>
    </div>
  );
};
