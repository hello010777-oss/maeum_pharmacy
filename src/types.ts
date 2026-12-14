export interface PrescriptionItem {
  id: string;
  name: string;
  category: 'candy' | 'action' | 'word' | 'hug' | 'play';
  usage: string;
  timing: string;
  icon?: string;
  dosage?: string;
  price?: number;
}

export interface HeartDiagnosis {
  diseaseName: string;
  worryDetail?: string;
  solutionText?: string;
  empatheticComment?: string;
  prescriptions: PrescriptionItem[];
  solutionSteps?: string[];
  cheerSlogan?: string;
  teacherNote?: string;
}

export interface PatientInfo {
  id: string;
  studentName: string;
  gender: 'boy' | 'girl' | 'neutral';
  studentNumber?: string;
  photoUrl: string | null;
  photoFilter?: string;
  stickerOverlay?: string | null;
}

export interface SymptomData {
  category: string;
  categoryIcon: string;
  detail: string;
  painLevel: number; // 1 to 5
  tags: string[];
  createdAt: string;
}

export interface HospitalConfig {
  schoolName: string;
  className: string;
  doctorTeacherName: string;
  hospitalName: string;
  pharmacyName: string;
  stampText: string;
  themeColor: 'pastel-pink' | 'pastel-blue' | 'pastel-green' | 'pastel-yellow' | 'pastel-purple';
  soundEnabled: boolean;
  voiceTtsEnabled: boolean;
}

export interface HeartRecord {
  id: string;
  createdAt: string;
  patient: PatientInfo;
  symptom: SymptomData;
  diagnosis: HeartDiagnosis;
  status: 'prescribed' | 'cured' | 'taking_medicine';
  classConfig: HospitalConfig;
}

export type TemplateType = 'foldable-envelope' | 'prescription-card' | 'zipper-label';
