import React from 'react';
import { Attendance, CeremonyAttendance } from '../types';
import { Toggle } from './ui/Toggle';
import { Stepper } from './ui/Stepper';
import { Translation } from '../translations';

interface Step2AttendanceProps {
  data: Attendance;
  updateData: (data: Partial<Attendance>) => void;
  errors?: Record<string, string>;
  t: Translation;
}

interface AttendanceSectionProps {
  counts: CeremonyAttendance;
  onChange: (counts: Partial<CeremonyAttendance>) => void;
  t: Translation;
  error?: string;
}

const AttendanceSection: React.FC<AttendanceSectionProps> = ({ counts, onChange, t, error }) => {
  if (!counts.isAttending) return null;

  return (
    <div className="mt-4 border-l-4 border-red-100 pl-4 ml-2 animate-in fade-in slide-in-from-top-4 duration-300">
       {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                <span className="block sm:inline">{error}</span>
            </div>
        )}
       <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-4">
          <Stepper 
            label={t.numAthletes}
            value={counts.athletesCount}  
            onChange={(v) => {
              const newCounts = { athletesCount: v };
              if (counts.wheelchairCount > v) {
                 // @ts-ignore
                 newCounts.wheelchairCount = v;
              }
              onChange(newCounts);
            }} 
          />
          <div className="ml-8 border-l-2 border-gray-300 pl-4">
            <Stepper 
              label={t.percentWheelchair}
              value={counts.wheelchairCount} 
              onChange={(v) => {
                if (v <= counts.athletesCount) {
                  onChange({ wheelchairCount: v });
                }
              }}
              max={counts.athletesCount}
            />
          </div>
        </div>

        <div className="mt-4">
          <Stepper 
            label={t.numCoaches}
            value={counts.coachesCount} 
            onChange={(v) => onChange({ coachesCount: v })} 
          />
        </div>
        
        <div className="mt-4">
          <Stepper 
            label={t.numVolunteers}
            value={counts.volunteersCount} 
            onChange={(v) => onChange({ volunteersCount: v })} 
          />
        </div>
    </div>
  );
};

export const Step2Attendance: React.FC<Step2AttendanceProps> = ({ data, updateData, errors, t }) => {
  
  const updateOpening = (updates: Partial<CeremonyAttendance>) => {
    updateData({
      opening: { ...data.opening, ...updates }
    });
  };

  const updateClosing = (updates: Partial<CeremonyAttendance>) => {
    updateData({
      closing: { ...data.closing, ...updates }
    });
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-red-900 mb-6">{t.step2}</h2>

      {/* Opening Ceremony */}
      <div className="space-y-4 pt-4">
        <Toggle 
          label={t.openingCeremony}
          checked={data.opening.isAttending} 
          onChange={(v) => updateOpening({ isAttending: v })} 
        />
        
        <AttendanceSection 
          counts={data.opening} 
          onChange={updateOpening} 
          t={t}
          error={errors?.attendanceOpening}
        />
      </div>

      {/* Closing Ceremony */}
      <div className="space-y-4 pt-8">
        <Toggle 
          label={t.closingCeremony}
          checked={data.closing.isAttending} 
          onChange={(v) => updateClosing({ isAttending: v })} 
        />
        
        <AttendanceSection 
          counts={data.closing} 
          onChange={updateClosing} 
          t={t}
           error={errors?.attendanceClosing}
        />
      </div>
    </div>
  );
};
