import React from 'react';
import { Club } from '../types';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Translation } from '../translations';

// Sample clubs data
const CLUBS = [
  { name: 'De Ravakkers', number: '10001' },
  { name: 'G-Sport Vlaanderen', number: '20002' },
  { name: 'Special Devils', number: '30003' },
  { name: 'Avalympics', number: '40004' },
  { name: 'Boas', number: '50005' },
  { name: 'DAIS vzw', number: '60006' },
  { name: 'Other', number: '' }
];

interface Step1ClubProps {
  data: Club;
  updateData: (data: Partial<Club>) => void;
  errors: Record<string, string>;
  t: Translation;
}


export const Step1Club: React.FC<Step1ClubProps> = ({ data, updateData, errors, t }) => {
  
  const isPredefinedClub = CLUBS.some(c => c.name === data.name && c.name !== 'Other');
  
  const selectValue = isPredefinedClub ? data.name : (data.name ? 'Other' : '');

  const handleClubChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;
    
    if (selectedValue === 'Other') {
      updateData({ name: 'Other', number: '' });
    } else {
      const selectedClub = CLUBS.find(c => c.name === selectedValue);
      if (selectedClub) {
        updateData({ 
          name: selectedClub.name, 
          number: selectedClub.number 
        });
      } else {
        updateData({ name: selectedValue });
      }
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-red-900 mb-6">{t.step1}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2 mb-4">
          <label className="text-lg font-semibold text-gray-800">
            {t.clubName}
          </label>
          <select
            value={selectValue}
            onChange={handleClubChange}
            className={`flex h-14 w-full rounded-lg border-2 border-gray-300 bg-white px-4 py-2 text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:border-transparent ${errors.name ? 'border-red-500' : ''}`}
          >
            <option value="">{t.chooseClub}</option>
            {CLUBS.map(club => (
              <option key={club.name} value={club.name}>
                {club.name}
              </option>
            ))}
          </select>
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

          {selectValue === 'Other' && (
            <div className="mt-2">
              <Input
                label={t.clubName}
                value={data.name === 'Other' ? '' : data.name}
                onChange={(e) => updateData({ name: e.target.value || 'Other' })} 
                placeholder={t.clubNamePlaceholder}
                error={errors.name && data.name !== 'Other' ? errors.name : undefined}
                required
              />
            </div>
          )}
        </div>
        <Input 
          label={t.clubNumber}
          value={data.number} 
          onChange={e => updateData({ number: e.target.value })}
          placeholder={t.clubNumberPlaceholder}
          error={errors.number}
          required
        />
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-4">{t.responsiblePerson}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            label={t.firstName}
            value={data.responsibleFirstName} 
            onChange={e => updateData({ responsibleFirstName: e.target.value })}
            placeholder={t.firstName}
            error={errors.responsibleFirstName}
            required
          />
          <Input 
            label={t.lastName}
            value={data.responsibleLastName} 
            onChange={e => updateData({ responsibleLastName: e.target.value })}
            placeholder={t.lastName}
            error={errors.responsibleLastName}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input 
          label={t.mobile}
          value={data.mobile} 
          onChange={e => updateData({ mobile: e.target.value })}
          type="tel"
          placeholder={t.mobilePlaceholder}
          error={errors.mobile}
          required
        />
        <Input 
          label={t.email}
          value={data.email} 
          onChange={e => updateData({ email: e.target.value })}
          type="email"
          placeholder={t.emailPlaceholder}
          error={errors.email}
          required
        />
      </div>
    </div>
  );
};
