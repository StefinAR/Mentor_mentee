
import type { MenteeFormData } from "../MenteeForm";

import {
  initialStudentData,
  initialPersonalDetailsData,
  initialEducationFamilyData,
  initialEducationRecord,
} from "../types/student";

import type {
  MenteeProfileResponse,
} from "../types/student";


// Convert frontend select values into nullable booleans.

function toNullableBoolean(
  value: string | boolean | null | undefined
): boolean | null {

  if (value === true || value === "true") return true;

  if (value === false || value === "false") return false;

  return null;
}


// Convert backend booleans into frontend select values.

function toSelectValue(
  value: boolean | null
): string {

  if (value === true) return "true";

  if (value === false) return "false";

  return "";
}


// Convert form data into multipart FormData.

export function buildMenteePayload(
  form: MenteeFormData
): FormData {

  const payload = new FormData();

  const {
    profile_photo,
    signature,
    ...studentFields
  } = form.student;

  const data = {

    ...studentFields,

    ...form.personal,

    ...form.educationFamily,

    living_in_rented_home: toNullableBoolean(
      form.educationFamily.living_in_rented_home
    ),

    has_siblings: toNullableBoolean(
      form.educationFamily.has_siblings
    ),

  };

  // JSON form data.

  payload.append("data", JSON.stringify(data));

  // Profile photograph.

  if (profile_photo instanceof File) {
    payload.append("profile_photo", profile_photo);
  }

  // Student signature.

  if (signature instanceof File) {
    payload.append("signature", signature);
  }

  return payload;
}


// Convert backend response into React form state.

export function mapBackendToFrontend(
  response: MenteeProfileResponse
): MenteeFormData {

  const student = {
    ...initialStudentData,

    ...Object.fromEntries(
      Object.keys(initialStudentData).map((key) => [
        key,
        response[key as keyof MenteeProfileResponse] ?? "",
      ])
    ),

    // File objects must be selected again to upload.
    profile_photo: null,
    signature: null,
  };

  const personal = {
    ...initialPersonalDetailsData,

    height: response.height ?? "",
    weight: response.weight ?? "",
    blood_group: response.blood_group ?? "",

    // Aadhaar is write-only in the backend.
    aadhaar_number: "",

    has_physical_disability:
      response.has_physical_disability,

    disability_details: response.disability_details ?? "",

    interests: response.interests ?? [],
    other_interests: response.other_interests ?? "",

    awards: response.awards ?? "",
    strengths: response.strengths ?? "",
    weaknesses: response.weaknesses ?? "",
  };

  const educationFamily = {

    ...initialEducationFamilyData,

    education_records:
      response.education_records?.length
        ? response.education_records.map((record) => ({
            education: record.education ?? "",
            school_name: record.school_name ?? "",
            pass_out_year: record.pass_out_year?.toString() ?? "",
            percentage: record.percentage ?? "",
          }))
        : [{ ...initialEducationRecord }],

    family_income: response.family_income ?? "",

    living_in_rented_home: toSelectValue(
      response.living_in_rented_home
    ),

    deceased_parent: response.deceased_parent ?? "",

    has_siblings: toSelectValue(
      response.has_siblings
    ),

    siblings: (response.siblings ?? []).map((sibling) => ({
      relationship: sibling.relationship ?? "",
      name: sibling.name ?? "",
      age: sibling.age?.toString() ?? "",
      currently_doing: sibling.currently_doing ?? "",
    })),

    additional_details: response.additional_details ?? "",
  };

  return {
    student: student as MenteeFormData["student"],
    personal,
    educationFamily,
  };
}
