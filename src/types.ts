export interface Club {
  name: string;
  number: string;
  responsibleFirstName: string;
  responsibleLastName: string;
  mobile: string;
  email: string;
}

export interface CeremonyAttendance {
  isAttending: boolean;
  athletesCount: number;
  coachesCount: number;
  volunteersCount: number;
  wheelchairCount: number;
}

export interface Attendance {
  opening: CeremonyAttendance;
  closing: CeremonyAttendance;
}

export type Gender = 'M' | 'F' | 'X';
export type Language = 'NL' | 'FR' | 'DE';
export type ShirtSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type Role = 'Oath' | 'Flag' | 'Torch';

export interface Participant {
  id: string;
  type: 'athlete' | 'coach';
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  language: Language;
  roles: Role[];
  shirtSize: ShirtSize;
  torchDetails?: TorchDetails;
}

export interface TorchDetails {
  distance: string;
}

export interface RegistrationData {
  club: Club;
  attendance: Attendance;
  participants: Participant[];
}
