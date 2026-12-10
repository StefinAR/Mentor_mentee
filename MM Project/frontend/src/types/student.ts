
export interface StudentProfileData {
  student_name: string;
  department: string;
  batch: string;
  gender: string;
  date_of_birth: string;
  date_of_joining: string;
  admission_number: string;
  registration_number: string;
  languages_known: string;
  qualification_index: string;
  religion_caste: string;

  phone_number: string;
  alternate_phone: string;
  email: string;
  college_email: string;

  father_guardian_name: string;
  father_occupation: string;
  father_phone: string;
  father_email: string;

  mother_name: string;
  mother_occupation: string;
  mother_phone: string;
  mother_email: string;

  house_number: string;
  house_name: string;
  post_office: string;
  village: string;
  street: string;
  town: string;
  taluk: string;
  district: string;
  state: string;
  pin_code: string;
  distance_from_college: string;
  residence_type: string;

  // File uploads
  profile_photo: File | null;
  signature: File | null;
}

export const initialStudentData: StudentProfileData = {
  student_name: "",
  department: "",
  batch: "",
  gender: "",
  date_of_birth: "",
  date_of_joining: "",
  admission_number: "",
  registration_number: "",
  languages_known: "",
  qualification_index: "",
  religion_caste: "",

  phone_number: "",
  alternate_phone: "",
  email: "",
  college_email: "",

  father_guardian_name: "",
  father_occupation: "",
  father_phone: "",
  father_email: "",

  mother_name: "",
  mother_occupation: "",
  mother_phone: "",
  mother_email: "",

  house_number: "",
  house_name: "",
  post_office: "",
  village: "",
  street: "",
  town: "",
  taluk: "",
  district: "",
  state: "",
  pin_code: "",
  distance_from_college: "",
  residence_type: "",

  profile_photo: null,
  signature: null,
};


// PAGE 5: PERSONAL DETAILS

export interface PersonalDetailsData {
  height: string;
  weight: string;
  blood_group: string;
  aadhaar_number: string;
  has_physical_disability: boolean | null;
  disability_details: string;
  interests: string[];
  other_interests: string;
  awards: string;
  strengths: string;
  weaknesses: string;
}

export const initialPersonalDetailsData: PersonalDetailsData = {
  height: "",
  weight: "",
  blood_group: "",
  aadhaar_number: "",
  has_physical_disability: null,
  disability_details: "",
  interests: [],
  other_interests: "",
  awards: "",
  strengths: "",
  weaknesses: "",
};


// PAGE 6: EDUCATIONAL DETAILS

export interface EducationRecordData {
  education: string;
  school_name: string;
  pass_out_year: string;
  percentage: string;
}

export interface SiblingData {
  relationship: string;
  name: string;
  age: string;
  currently_doing: string;
}

export interface EducationFamilyData {
  education_records: EducationRecordData[];
  family_income: string;
  living_in_rented_home: string;
  deceased_parent: string;
  has_siblings: string;
  siblings: SiblingData[];
  additional_details: string;
}

export const initialEducationRecord: EducationRecordData = {
  education: "",
  school_name: "",
  pass_out_year: "",
  percentage: "",
};

export const initialSibling: SiblingData = {
  relationship: "",
  name: "",
  age: "",
  currently_doing: "",
};

export const initialEducationFamilyData: EducationFamilyData = {
  education_records: [{ ...initialEducationRecord }],
  family_income: "",
  living_in_rented_home: "",
  deceased_parent: "",
  has_siblings: "",
  siblings: [],
  additional_details: "",
};


export interface MenteeProfileResponse {
  id: number;

  status: "DRAFT" | "SUBMITTED" | "REVIEWED";

  completed_step: number;

  student_name: string;
  department: string;
  batch: string;
  gender: string;

  date_of_birth: string | null;
  date_of_joining: string | null;

  admission_number: string | null;
  registration_number: string | null;

  languages_known: string;
  qualification_index: string;
  religion_caste: string;

  phone_number: string;
  alternate_phone: string;

  email: string;
  college_email: string;

  father_guardian_name: string;
  father_occupation: string;
  father_phone: string;
  father_email: string;

  mother_name: string;
  mother_occupation: string;
  mother_phone: string;
  mother_email: string;

  house_number: string;
  house_name: string;
  post_office: string;
  village: string;
  street: string;
  town: string;
  taluk: string;
  district: string;
  state: string;
  pin_code: string;

  distance_from_college: string;
  residence_type: string;

  profile_photo: string | null;
  signature: string | null;

  height: string | null;
  weight: string | null;
  blood_group: string;

  has_physical_disability: boolean | null;
  disability_details: string;

  interests: string[];
  other_interests: string;

  awards: string;
  strengths: string;
  weaknesses: string;

  family_income: string;

  living_in_rented_home: boolean | null;
  deceased_parent: string;
  has_siblings: boolean | null;

  additional_details: string;

  education_records: {
    id: number;
    education: string;
    school_name: string;
    pass_out_year: number | null;
    percentage: string | null;
  }[];

  siblings: {
    id: number;
    relationship: string;
    name: string;
    age: number | null;
    currently_doing: string;
  }[];
}
