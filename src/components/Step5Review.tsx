import React from 'react';
import { RegistrationData, Participant } from '../types';
import { Button } from './ui/Button';
import { Edit2, CheckCircle2 } from 'lucide-react';
import { Translation } from '../translations';

interface Step5ReviewProps {
  data: RegistrationData;
  goToStep: (step: number) => void;
  onSubmit: () => void;
  t: Translation;
}

export const Step5Review: React.FC<Step5ReviewProps> = ({ data, goToStep, onSubmit, t }) => {
  const SectionHeader = ({ title, step }: { title: string; step: number }) => (
    <div className="flex justify-between items-center bg-red-50 p-4 -mx-6 -mt-6 mb-4 border-b border-red-100 rounded-t-xl">
      <h3 className="text-xl font-bold text-red-900">{title}</h3>
      <button 
        onClick={() => goToStep(step)}
        className="text-red-600 hover:text-red-800 flex items-center gap-1 font-semibold"
      >
        <Edit2 size={18} /> {t.edit}
      </button>
    </div>
  );

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-red-900 mb-6">{t.step5}</h2>

      {/* Club Info */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <SectionHeader title={t.step1} step={1} />
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-gray-500">{t.lblClubName}</dt>
            <dd className="font-semibold text-lg">{data.club.name || '-'}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">{t.lblClubNumber}</dt>
            <dd className="font-semibold text-lg">{data.club.number || '-'}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">{t.lblResponsible}</dt>
            <dd className="font-semibold text-lg">
              {`${data.club.responsibleFirstName || ''} ${data.club.responsibleLastName || ''}`.trim() || '-'}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">{t.lblEmail}</dt>
            <dd className="font-semibold text-lg">{data.club.email || '-'}</dd>
          </div>
        </dl>
      </div>

      {/* Attendance */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <SectionHeader title={t.step2} step={2} />
        
        {/* Opening Ceremony */}
        <div className="mb-6">
           <div className="flex justify-between items-center mb-2">
              <h4 className="font-semibold text-gray-700">{t.lblOpening}</h4>
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${data.attendance.opening.isAttending ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {data.attendance.opening.isAttending ? t.yes : t.no}
              </span>
           </div>
           {data.attendance.opening.isAttending && (
             <div className="grid grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
                <div>
                   <dt className="text-xs text-gray-500 uppercase tracking-wide">{t.lblAthletes}</dt>
                   <dd className="font-bold text-xl">{data.attendance.opening.athletesCount}</dd>
                   {data.attendance.opening.wheelchairCount > 0 && (
                     <p className="text-xs text-gray-500 mt-1">
                       ({data.attendance.opening.wheelchairCount} {t.lblWheelchairs.toLowerCase()})
                     </p>
                   )}
                </div>
                <div>
                   <dt className="text-xs text-gray-500 uppercase tracking-wide">{t.lblCoaches}</dt>
                   <dd className="font-bold text-xl">{data.attendance.opening.coachesCount}</dd>
                </div>
                <div>
                   <dt className="text-xs text-gray-500 uppercase tracking-wide">{t.lblVolunteers}</dt>
                   <dd className="font-bold text-xl">{data.attendance.opening.volunteersCount}</dd>
                </div>
             </div>
           )}
        </div>

        {/* Closing Ceremony */}
        <div>
           <div className="flex justify-between items-center mb-2">
              <h4 className="font-semibold text-gray-700">{t.lblClosing}</h4>
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${data.attendance.closing.isAttending ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {data.attendance.closing.isAttending ? t.yes : t.no}
              </span>
           </div>
           {data.attendance.closing.isAttending && (
             <div className="grid grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
                <div>
                   <dt className="text-xs text-gray-500 uppercase tracking-wide">{t.lblAthletes}</dt>
                   <dd className="font-bold text-xl">{data.attendance.closing.athletesCount}</dd>
                   {data.attendance.closing.wheelchairCount > 0 && (
                     <p className="text-xs text-gray-500 mt-1">
                       ({data.attendance.closing.wheelchairCount} {t.lblWheelchairs.toLowerCase()})
                     </p>
                   )}
                </div>
                <div>
                   <dt className="text-xs text-gray-500 uppercase tracking-wide">{t.lblCoaches}</dt>
                   <dd className="font-bold text-xl">{data.attendance.closing.coachesCount}</dd>
                </div>
                <div>
                   <dt className="text-xs text-gray-500 uppercase tracking-wide">{t.lblVolunteers}</dt>
                   <dd className="font-bold text-xl">{data.attendance.closing.volunteersCount}</dd>
                </div>
             </div>
           )}
        </div>
      </div>

      {/* Participants */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <SectionHeader title={t.step3} step={3} />
        {data.participants.length === 0 ? (
          <p className="text-gray-500 italic">{t.noParticipants}</p>
        ) : (
          <div className="space-y-4">
            {data.participants.map((p, i) => (
              <div key={p.id} className="border-b last:border-0 pb-4 last:pb-0">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-lg">{p.firstName} {p.lastName}</span>
                    <span className="ml-2 text-sm bg-gray-100 px-2 py-1 rounded text-gray-600 uppercase">
                      {p.type === 'athlete' ? t.athlete : t.coach}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {p.roles.map(r => (
                      <span key={r} className="text-xs font-bold bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                        {r === 'Oath' ? t.roleOath : r === 'Flag' ? t.roleFlag : t.roleTorch}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {p.gender} | {p.dateOfBirth} | Size: {p.shirtSize}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Torch Run */}
      {data.participants.some(p => p.roles.includes('Torch')) && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <SectionHeader title={t.step4} step={3} />
            <div className="space-y-4">
                {data.participants.filter(p => p.roles.includes('Torch')).map(p => (
                    <div key={p.id} className="flex justify-between items-center border-b last:border-0 pb-2">
                        <span className="font-semibold">{p.firstName} {p.lastName}</span>
                        <div className="text-right">
                            <div className="text-sm text-gray-600">{t.desiredDistance}: <span className="font-bold">{p.torchDetails?.distance || '-'}</span></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      )}

      <div className="pt-8">
        <Button onClick={onSubmit} variant="primary" size="lg" className="w-full bg-green-600 hover:bg-green-700 text-2xl py-6">
          <CheckCircle2 className="mr-3" size={32} /> {t.confirmSubmit}
        </Button>
        <p className="text-center text-gray-500 mt-4">
            {t.emailConfirmation} <strong>{data.club.email || "your email address"}</strong>.
        </p>
      </div>
    </div>
  );
};
