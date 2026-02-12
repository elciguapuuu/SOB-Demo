export interface Translation {
  title: string;
  step1: string;
  step2: string;
  step3: string;
  step4: string;
  step5: string;
  next: string;
  back: string;
  footerText: string;
  submitSuccess: string;
  
  // Step 1
  selectClub: string;
  chooseClub: string;
  clubName: string;
  clubNamePlaceholder: string;
  clubNumber: string;
  clubNumberPlaceholder: string;
  responsiblePerson: string;
  responsiblePlaceholder: string;
  mobile: string;
  mobilePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  
  // Step 2
  ceremonies: string;
  openingCeremony: string;
  closingCeremony: string;
  participantsCount: string;
  numAthletes: string;
  numCoaches: string;
  percentWheelchair: string;
  yes: string;
  no: string;

  // Step 3
  addParticipantDesc: string;
  participant: string;
  removeParticipant: string;
  athlete: string;
  coach: string;
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  language: string;
  specialRoles: string;
  roleOath: string;
  roleFlag: string;
  roleTorch: string;
  shirtSize: string;
  addParticipantBtn: string;
  male: string;
  female: string;
  other: string;
  dutch: string;
  french: string;
  german: string;
  desiredDistance: string;
  custom: string;
  customDistance: string;

  // Step 5
  edit: string;
  confirmSubmit: string;
  emailConfirmation: string;
  
  // Review Labels
  lblClubName: string;
  lblClubNumber: string;
  lblResponsible: string;
  lblEmail: string;
  lblOpening: string;
  lblClosing: string;
  lblAthletes: string;
  lblCoaches: string;
  lblWheelchairs: string;
  noParticipants: string;

  // Errors
  errClubName: string;
  errClubNumber: string;
  errResponsible: string;
  errEmail: string;
  errEmailInvalid: string;
  errMobile: string;
  errFirstName: string;
  errLastName: string;
  errDob: string;
  errRoleRequired: string;
  errParticipantsRequired: string;
}

export const translations: Record<Language, Translation> = {
  EN: {
    title: 'Registration',
    step1: 'Step 1: Club & Contact',
    step2: 'Step 2: Event & Attendance',
    step3: 'Step 3: Participants & Roles',
    step4: 'Torch Run Details',
    step5: 'Step 4: Review & Submit',
    next: 'Next Step',
    back: 'Back',
    footerText: 'Special Olympics Belgium Registration Portal',
    submitSuccess: 'Registration Submitted! (This is a demo)',

    selectClub: 'Select your club (optional)',
    chooseClub: '-- Choose a club --',
    clubName: 'Club Name',
    clubNamePlaceholder: 'e.g. Special Olympics Antwerp',
    clubNumber: 'Club Number',
    clubNumberPlaceholder: 'e.g. 12345',
    responsiblePerson: 'Responsible Person',
    responsiblePlaceholder: 'First and Last Name',
    mobile: 'Mobile Phone',
    mobilePlaceholder: '+32 4...',
    email: 'Email',
    emailPlaceholder: 'contact@club.be',

    ceremonies: 'Ceremonies',
    openingCeremony: 'Opening Ceremony?',
    closingCeremony: 'Closing Ceremony?',
    participantsCount: 'Participants Count',
    numAthletes: 'Number of Athletes',
    numCoaches: 'Number of Coaches',
    numVolunteers: 'Number of Volunteers',
    percentWheelchair: '↳ Of which use a wheelchair',
    yes: 'YES',
    no: 'NO',

    addParticipantDesc: 'Add participants who will take special roles like carrying the Torch, the Flag, or taking the Oath.',
    participant: 'Participant',
    removeParticipant: 'Remove participant',
    athlete: 'ATHLETE',
    coach: 'COACH',
    firstName: 'First Name',
    lastName: 'Last Name',
    dob: 'Date of Birth',
    gender: 'Gender',
    language: 'Language',
    specialRoles: 'Special Roles',
    roleOath: 'Oath',
    roleFlag: 'Flag',
    roleTorch: 'Torch',
    shirtSize: 'T-shirt Size',
    addParticipantBtn: 'Add Participant',
    male: 'Male',
    female: 'Female',
    other: 'X',
    dutch: 'Nederlands',
    french: 'Français',
    german: 'Deutsch',
    desiredDistance: 'Desired Run Distance',
    custom: 'Custom',
    customDistance: 'Enter custom distance',

    edit: 'Edit',
    confirmSubmit: 'Confirm & Submit Registration',
    emailConfirmation: 'You will receive a confirmation email at',

    lblClubName: 'Club Name',
    lblClubNumber: 'Club Number',
    lblResponsible: 'Responsible Person',
    lblEmail: 'Email',
    lblOpening: 'Opening Ceremony',
    lblClosing: 'Closing Ceremony',
    lblAthletes: 'Athletes',
    lblCoaches: 'Coaches',
    lblVolunteers: 'Volunteers',
    lblWheelchairs: 'Wheelchairs',
    noParticipants: 'No participants added.',

    errClubName: 'Club Name is required',
    errClubNumber: 'Club Number is required',
    errResponsible: 'Responsible Person is required',
    errEmail: 'Email is required',
    errEmailInvalid: 'Invalid email format',
    errMobile: 'Mobile Phone is required',
    errFirstName: 'First Name is required',
    errLastName: 'Last Name is required',
    errDob: 'Date of Birth is required',
    errRoleRequired: 'At least one role is required',
    errParticipantsRequired: 'At least one participant (Athlete or Coach) is required',
  },
  NL: {
    title: 'Registratie',
    step1: 'Stap 1: Club & Contact',
    step2: 'Stap 2: Evenement & Aanwezigheid',
    step3: 'Stap 3: Deelnemers & Rollen',
    step4: 'Fakkeltocht Details',
    step5: 'Stap 4: Overzicht & Verzenden',
    next: 'Volgende Stap',
    back: 'Terug',
    footerText: 'Special Olympics Belgium Registratie Portaal',
    submitSuccess: 'Registratie Verzonden! (Dit is een demo)',

    selectClub: 'Selecteer je club (optioneel)',
    chooseClub: '-- Kies een club --',
    clubName: 'Club Naam',
    clubNamePlaceholder: 'bv. Special Olympics Antwerpen',
    clubNumber: 'Club Nummer',
    clubNumberPlaceholder: 'bv. 12345',
    responsiblePerson: 'Verantwoordelijke',
    responsiblePlaceholder: 'Voor- en Achternaam',
    mobile: 'GSM Nummer',
    mobilePlaceholder: '+32 4...',
    email: 'E-mail',
    emailPlaceholder: 'contact@club.be',

    ceremonies: 'Ceremonies',
    openingCeremony: 'Openingsceremonie?',
    closingCeremony: 'Sluitingsceremonie?',
    participantsCount: 'Aantal Deelnemers',
    numAthletes: 'Aantal Atleten',
    numCoaches: 'Aantal Coaches',
    numVolunteers: 'Aantal Vrijwilligers',
    percentWheelchair: '↳ Waarvan rolstoelgebruikers',
    yes: 'JA',
    no: 'NEE',

    addParticipantDesc: 'Voeg deelnemers toe voor speciale rollen zoals de Fakkel, Vlag of de Eed.',
    participant: 'Deelnemer',
    removeParticipant: 'Verwijder deelnemer',
    athlete: 'ATLEET',
    coach: 'COACH',
    firstName: 'Voornaam',
    lastName: 'Achternaam',
    dob: 'Geboortedatum',
    gender: 'Geslacht',
    language: 'Taal',
    specialRoles: 'Speciale Rollen',
    roleOath: 'Eed',
    roleFlag: 'Vlag',
    roleTorch: 'Fakkel',
    shirtSize: 'T-shirt Maat',
    addParticipantBtn: 'Deelnemer Toevoegen',
    male: 'Man',
    female: 'Vrouw',
    other: 'X',
    dutch: 'Nederlands',
    french: 'Français',
    german: 'Deutsch',
    desiredDistance: 'Gewenste Afstand',
    custom: 'Aangepast',
    customDistance: 'Voer afstand in',

    edit: 'Bewerk',
    confirmSubmit: 'Bevestig & Verzenden',
    emailConfirmation: 'Je ontvangt een bevestigingsmail op',

    lblClubName: 'Club Naam',
    lblClubNumber: 'Club Nummer',
    lblResponsible: 'Verantwoordelijke',
    lblEmail: 'E-mail',
    lblOpening: 'Openingsceremonie',
    lblClosing: 'Sluitingsceremonie',
    lblAthletes: 'Atleten',
    lblVolunteers: 'Vrijwilligers',
    lblCoaches: 'Coaches',
    lblWheelchairs: 'Rolstoelen',
    noParticipants: 'Geen deelnemers toegevoegd.',

    errClubName: 'Club Naam is verplicht',
    errClubNumber: 'Club Nummer is verplicht',
    errResponsible: 'Verantwoordelijke is verplicht',
    errEmail: 'E-mail is verplicht',
    errEmailInvalid: 'Ongeldig e-mailformaat',
    errMobile: 'GSM Nummer is verplicht',
    errFirstName: 'Voornaam is verplicht',
    errLastName: 'Achternaam is verplicht',
    errRoleRequired: 'Minstens één rol is verplicht',
    errDob: 'Geboortedatum is verplicht',
    errParticipantsRequired: 'Minstens één deelnemer (Atleet of Coach) is verplicht',
  },
  FR: {
    title: 'Inscription',
    step1: 'Étape 1: Club & Contact',
    step2: 'Étape 2: Événement & Présence',
    step3: 'Étape 3: Participants & Rôles',
    step4: 'Détails de la Flamme',
    step5: 'Étape 4: Révision',
    next: 'Étape Suivante',
    back: 'Retour',
    footerText: 'Portail d\'Inscription Special Olympics Belgium',
    submitSuccess: 'Inscription Envoyée ! (Ceci est une démo)',

    selectClub: 'Sélectionnez votre club (optionnel)',
    chooseClub: '-- Choisissez un club --',
    clubName: 'Nom du Club',
    clubNamePlaceholder: 'ex. Special Olympics Bruxelles',
    clubNumber: 'Numéro du Club',
    clubNumberPlaceholder: 'ex. 12345',
    responsiblePerson: 'Personne Responsable',
    responsiblePlaceholder: 'Prénom et Nom',
    mobile: 'Téléphone Mobile',
    mobilePlaceholder: '+32 4...',
    email: 'E-mail',
    emailPlaceholder: 'contact@club.be',

    ceremonies: 'Cérémonies',
    openingCeremony: 'Cérémonie d\'Ouverture?',
    closingCeremony: 'Cérémonie de Clôture?',
    participantsCount: 'Nombre de Participants',
    numAthletes: 'Nombre d\'Athlètes',
    numCoaches: 'Nombre de Coachs',
    numVolunteers: 'Nombre de Bénévoles',
    percentWheelchair: '↳ Dont utilisateurs de fauteuil roulant',
    yes: 'OUI',
    no: 'NON',

    addParticipantDesc: 'Ajoutez des participants pour des rôles spéciaux comme la Flamme, le Drapeau ou le Serment.',
    participant: 'Participant',
    removeParticipant: 'Supprimer participant',
    athlete: 'ATHLÈTE',
    coach: 'COACH',
    firstName: 'Prénom',
    lastName: 'Nom',
    dob: 'Date de Naissance',
    gender: 'Sexe',
    language: 'Langue',
    specialRoles: 'Rôles Spéciaux',
    roleOath: 'Serment',
    roleFlag: 'Drapeau',
    roleTorch: 'Flamme',
    shirtSize: 'Taille T-shirt',
    addParticipantBtn: 'Ajouter Participant',
    male: 'Homme',
    female: 'Femme',
    other: 'X',
    dutch: 'Nederlands',
    french: 'Français',
    german: 'Deutsch',
    desiredDistance: 'Distance Souhaitée',
    custom: 'Autre',
    customDistance: 'Entrer distance',

    edit: 'Modifier',
    confirmSubmit: 'Confirmer & Envoyer',
    emailConfirmation: 'Vous recevrez un e-mail de confirmation à',

    lblClubName: 'Nom du Club',
    lblClubNumber: 'Numéro du Club',
    lblResponsible: 'Responsable',
    lblEmail: 'E-mail',
    lblOpening: 'Cérémonie d\'Ouverture',
    lblClosing: 'Cérémonie de Clôture',
    lblVolunteers: 'Bénévoles',
    lblAthletes: 'Athlètes',
    lblCoaches: 'Coachs',
    lblWheelchairs: 'Fauteuils',
    noParticipants: 'Aucun participant ajouté.',

    errClubName: 'Le nom du club est requis',
    errClubNumber: 'Le numéro du club est requis',
    errResponsible: 'Le responsable est requis',
    errEmail: 'L\'e-mail est requis',
    errEmailInvalid: 'Format d\'e-mail invalide',
    errMobile: 'Le numéro de GSM est requis',
    errFirstName: 'Le prénom est requis',
    errRoleRequired: 'Au moins un rôle est requis',
    errLastName: 'Le nom est requis',
    errDob: 'La date de naissance est requise',
    errParticipantsRequired: 'Au moins un participant (Athlète ou Coach) est requis',
  }
};
