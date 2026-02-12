import { useState } from 'react';
import { RegistrationData, Club, Attendance, Participant } from './types';
import { Step1Club } from './components/Step1Club';
import { Step2Attendance } from './components/Step2Attendance';
import { Step3Roles } from './components/Step3Roles';
import { Step5Review } from './components/Step5Review';
import { LandingPage } from './components/LandingPage';
import { ProgressBar } from './components/ui/ProgressBar';
import { Button } from './components/ui/Button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { translations, Language } from './translations';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [step, setStep] = useState(1);
  const [maxReachedStep, setMaxReachedStep] = useState(1);
  const [lang, setLang] = useState<Language>('NL');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const t = translations[lang];
  const totalSteps = 4;

  const [formData, setFormData] = useState<RegistrationData>({
    club: {
      name: '',
      number: '',
      responsibleFirstName: '',
      responsibleLastName: '',
      mobile: '',
      email: '',
    },
    attendance: {
      opening: {
        isAttending: false,
        athletesCount: 0,
        coachesCount: 0,
        volunteersCount: 0,
        wheelchairCount: 0,
      },
      closing: {
        isAttending: false,
        athletesCount: 0,
        coachesCount: 0,
        volunteersCount: 0,
        wheelchairCount: 0,
      },
    },
    participants: [],
  });

  const updateClub = (clubData: Partial<Club>) => {
    setFormData(prev => ({ ...prev, club: { ...prev.club, ...clubData } }));
    // Clear errors when user types
    if (Object.keys(errors).length > 0) setErrors({});
  };

  const updateAttendance = (attendanceData: Partial<Attendance>) => {
    setFormData(prev => ({ ...prev, attendance: { ...prev.attendance, ...attendanceData } }));
  };

  const updateParticipants = (participants: Participant[]) => {
    setFormData(prev => ({ ...prev, participants }));
    if (Object.keys(errors).length > 0) setErrors({});
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    if (currentStep === 1) {
      if (!formData.club.name.trim()) newErrors.name = t.errClubName;
      if (!formData.club.number.trim()) newErrors.number = t.errClubNumber;
      if (!formData.club.responsibleFirstName.trim()) newErrors.responsibleFirstName = t.errFirstName;
      if (!formData.club.responsibleLastName.trim()) newErrors.responsibleLastName = t.errLastName;
      if (!formData.club.email.trim()) {
        newErrors.email = t.errEmail;
      } else if (!/^\S+@\S+\.\S+$/.test(formData.club.email)) {
        newErrors.email = t.errEmailInvalid;
      }
      if (!formData.club.mobile.trim()) newErrors.mobile = t.errMobile;
    }

    if (currentStep === 2) {
      const { opening, closing } = formData.attendance;
      let hasError = false;

      if (opening.isAttending) {
         if (opening.athletesCount === 0 && opening.coachesCount === 0 && opening.volunteersCount === 0) {
            newErrors.attendanceOpening = t.errParticipantsRequired;
            hasError = true;
         }
      }
      
      if (closing.isAttending) {
         if (closing.athletesCount === 0 && closing.coachesCount === 0 && closing.volunteersCount === 0) {
            newErrors.attendanceClosing = t.errParticipantsRequired;
            hasError = true;
         }
      }

      if (!opening.isAttending && !closing.isAttending) {
        // Optional: Require at least one ceremony? Or warn?
        // For now, let's assume they might register without ceremonies if that's allowed, 
        // OR if the user intends so. But typically we want some participation.
        // Let's enforce attending at least one for this demo validation, or simply ensure if checked > 0.
        // I'll stick to: IF checked THEN > 0.
      }
    }

    if (currentStep === 3) {
      if (formData.participants.length === 0) {
         // Maybe enforce at least one participant overall?
      }
      
      formData.participants.forEach(p => {
        if (!p.firstName.trim()) newErrors[`participant_${p.id}_firstName`] = t.errFirstName;
        if (!p.lastName.trim()) newErrors[`participant_${p.id}_lastName`] = t.errLastName;
        if (!p.dateOfBirth) newErrors[`participant_${p.id}_dateOfBirth`] = t.errDob;
        if (p.roles.length === 0) newErrors[`participant_${p.id}_roles`] = t.errRoleRequired;

        // Validation for Torch Role Distance
        if (p.roles.includes('Torch')) {
            if (!p.torchDetails?.distance) {
                newErrors[`participant_${p.id}_torchDistance`] = 'Required';
            }
        }
      });
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      isValid = false;
    } else {
      setErrors({});
    }

    return isValid;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      if (step < totalSteps) {
        const next = step + 1;
        setStep(next);
        setMaxReachedStep(Math.max(maxReachedStep, next));
      }
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const goToStep = (stepNumber: number) => {
    // Basic validation when jumping forward
    if (stepNumber > step && !validateStep(step)) {
      return; 
    }
    setStep(stepNumber);
  };

  const handleSubmit = () => {
    alert(t.submitSuccess);
    console.log(formData);
  };
  if (showLanding) {
    return <LandingPage onStart={() => setShowLanding(false)} lang={lang} setLang={setLang} />;
  }

  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        {/* Header with High Contrast and Language Toggles */}
      <header className="bg-white shadow-sm sticky top-0 z-50 h-24 flex items-center">
        <div className="max-w-6xl w-full mx-auto px-4 flex justify-between items-center">
            <div className="flex items-center gap-6">
              <img src="/sob2.png" alt="SOB Logo" className="h-16 w-auto" />
              <div className="hidden md:block w-px h-12 bg-gray-300"></div>
              <h1 className="text-3xl font-black text-red-600 uppercase tracking-tighter hidden md:block">{t.title}</h1>
            </div>
            
            <div className="flex items-center gap-4">
                <div className="flex bg-gray-100 rounded p-1">
                    {(['NL', 'FR', 'EN'] as Language[]).map(l => (
                        <button 
                            key={l}
                            onClick={() => setLang(l)} 
                            className={`px-3 py-1 text-sm font-bold rounded transition-all ${
                                lang === l 
                                ? 'bg-white text-red-600 shadow-sm' 
                                : 'text-gray-500 hover:text-gray-900'
                            }`}
                        >
                            {l}
                        </button>
                    ))}
                </div>
            </div>
        </div>
      </header>

      <main className="flex-1 w-full mx-auto bg-gray-50 pt-12">
        <div className="max-w-4xl mx-auto px-4 pb-16">
            <ProgressBar 
              currentStep={step} 
              totalSteps={totalSteps} 
              maxReachedStep={maxReachedStep}
              onStepClick={goToStep}
            />
            
            <div className="bg-white rounded-lg shadow-lg p-6 md:p-10 min-h-[500px] flex flex-col border-t-4 border-red-600">
                <div className="flex-1 mb-8">
                {step === 1 && <Step1Club data={formData.club} updateData={updateClub} errors={errors} t={t} />}
                {step === 2 && <Step2Attendance data={formData.attendance} updateData={updateAttendance} errors={errors} t={t} />}
                {step === 3 && <Step3Roles participants={formData.participants} updateParticipants={updateParticipants} errors={errors} t={t} />}
                {step === 4 && <Step5Review data={formData} goToStep={goToStep} onSubmit={handleSubmit} t={t} />}
            </div>

            {/* Navigation Buttons */}
            {step < 4 && (
                <div className="flex justify-between items-center pt-8 border-t border-gray-100 mt-auto">
                    <Button 
                        variant="secondary" 
                        onClick={prevStep} 
                        disabled={step === 1}
                        className={step === 1 ? 'invisible' : ''}
                    >
                        <ArrowLeft className="mr-2" /> {t.back}
                    </Button>
                    <Button onClick={nextStep} variant="primary">
                        {t.next} <ArrowRight className="ml-2" />
                    </Button>
                </div>
            )}
        </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12 text-center mt-auto">
        <div className="max-w-4xl mx-auto px-4">
             <img src="/sob2.png" alt="SOB Logo" className="h-16 w-auto mx-auto mb-6 brightness-0 invert opacity-50" />
            <p className="opacity-70 font-medium tracking-wide uppercase text-sm mb-2">{t.footerText}</p>
            <p className="opacity-40 text-xs">© 2026 Special Olympics Belgium. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App