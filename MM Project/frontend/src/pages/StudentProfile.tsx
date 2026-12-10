
import type { ReactNode } from "react";
import type { StudentProfileData } from "../types/student";

interface Props {
  data: StudentProfileData;
  onChange: (data: StudentProfileData) => void;
}

type TextFieldName = Exclude<
  keyof StudentProfileData,
  "profile_photo" | "signature"
>;

// Reusable Section component
function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold text-slate-900">
        {title}
      </h2>
      {children}
    </section>
  );
}

// Reusable Field component
function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  inputClass,
}: {
  label: string;
  name: TextFieldName;
  value: string;
  onChange: (field: TextFieldName, value: string) => void;
  type?: string;
  placeholder?: string;
  inputClass: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

export default function StudentProfile({ data, onChange }: Props) {
  function update(field: TextFieldName, value: string) {
    onChange({ ...data, [field]: value });
  }

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const fields: {
    label: string;
    name: TextFieldName;
    type?: string;
    placeholder?: string;
  }[] = [
    { label: "Student Name", name: "student_name", placeholder: "Full name" },
    { label: "Department", name: "department", placeholder: "Department" },
    { label: "Batch", name: "batch", placeholder: "e.g. 2024-2027" },
    { label: "Date of Birth", name: "date_of_birth", type: "date" },
    { label: "Date of Joining", name: "date_of_joining", type: "date" },
    { label: "Admission Number", name: "admission_number" },
    { label: "Registration Number", name: "registration_number" },
    { label: "Languages Known", name: "languages_known" },
    { label: "Qualification Index", name: "qualification_index" },
    { label: "Religion / Caste", name: "religion_caste" },
  ];

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <p className="text-sm font-semibold tracking-wider text-blue-600">
          STEP 1 OF 4
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Student Profile
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Enter your personal, contact and guardian information.
        </p>
      </div>

      {/* Basic Information */}
      <Section title="Basic Information">
        <div className="grid gap-5 sm:grid-cols-2">

          {fields.slice(0, 7).map((field) => (
            <Field
              key={field.name}
              {...field}
              value={data[field.name] ?? ""}
              onChange={update}
              inputClass={inputClass}
            />
          ))}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Gender
            </label>

            <select
              value={data.gender}
              onChange={(e) => update("gender", e.target.value)}
              className={inputClass}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {fields.slice(7).map((field) => (
            <Field
              key={field.name}
              {...field}
              value={data[field.name] ?? ""}
              onChange={update}
              inputClass={inputClass}
            />
          ))}

        </div>
      </Section>

      {/* Contact Information */}
      <Section title="Contact Information">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Phone Number" name="phone_number" value={data.phone_number} onChange={update} inputClass={inputClass} />
          <Field label="Alternate Phone" name="alternate_phone" value={data.alternate_phone} onChange={update} inputClass={inputClass} />
          <Field label="Personal Email" name="email" value={data.email} onChange={update} type="email" inputClass={inputClass} />
          <Field label="College Email" name="college_email" value={data.college_email} onChange={update} type="email" inputClass={inputClass} />
        </div>
      </Section>

      {/* Father / Guardian */}
      <Section title="Father / Guardian Details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Father / Guardian Name" name="father_guardian_name" value={data.father_guardian_name} onChange={update} inputClass={inputClass} />
          <Field label="Occupation" name="father_occupation" value={data.father_occupation} onChange={update} inputClass={inputClass} />
          <Field label="Phone Number" name="father_phone" value={data.father_phone} onChange={update} inputClass={inputClass} />
          <Field label="Email" name="father_email" value={data.father_email} onChange={update} type="email" inputClass={inputClass} />
        </div>
      </Section>

      {/* Mother Details */}
      <Section title="Mother Details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Mother's Name" name="mother_name" value={data.mother_name} onChange={update} inputClass={inputClass} />
          <Field label="Occupation" name="mother_occupation" value={data.mother_occupation} onChange={update} inputClass={inputClass} />
          <Field label="Phone Number" name="mother_phone" value={data.mother_phone} onChange={update} inputClass={inputClass} />
          <Field label="Email" name="mother_email" value={data.mother_email} onChange={update} type="email" inputClass={inputClass} />
        </div>
      </Section>

      {/* Permanent Address */}
      <Section title="Permanent Address">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="House Number" name="house_number" value={data.house_number} onChange={update} inputClass={inputClass} />
          <Field label="House Name" name="house_name" value={data.house_name} onChange={update} inputClass={inputClass} />
          <Field label="Post Office" name="post_office" value={data.post_office} onChange={update} inputClass={inputClass} />
          <Field label="Village" name="village" value={data.village} onChange={update} inputClass={inputClass} />
          <Field label="Street" name="street" value={data.street} onChange={update} inputClass={inputClass} />
          <Field label="Town" name="town" value={data.town} onChange={update} inputClass={inputClass} />
          <Field label="Taluk" name="taluk" value={data.taluk} onChange={update} inputClass={inputClass} />
          <Field label="District" name="district" value={data.district} onChange={update} inputClass={inputClass} />
          <Field label="State" name="state" value={data.state} onChange={update} inputClass={inputClass} />
          <Field label="PIN Code" name="pin_code" value={data.pin_code} onChange={update} inputClass={inputClass} />
          <Field label="Distance from College" name="distance_from_college" value={data.distance_from_college} onChange={update} inputClass={inputClass} />

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Residence Type
            </label>

            <select
              value={data.residence_type}
              onChange={(e) => update("residence_type", e.target.value)}
              className={inputClass}
            >
              <option value="">Select residence type</option>
              <option value="Hosteller">Hosteller</option>
              <option value="Day Scholar">Day Scholar</option>
            </select>
          </div>
        </div>
      </Section>

      {/* Student Photo and Signature */}
      <Section title="Student Photo & Signature">
        <div className="grid gap-6 sm:grid-cols-2">

          {/* Student Photo */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Student Photograph
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                onChange({
                  ...data,
                  profile_photo: e.target.files?.[0] ?? null,
                })
              }
              className={inputClass}
            />

            {data.profile_photo && (
              <p className="mt-2 text-xs text-green-600">
                Selected: {data.profile_photo.name}
              </p>
            )}
          </div>

          {/* Student Signature */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Student Signature
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                onChange({
                  ...data,
                  signature: e.target.files?.[0] ?? null,
                })
              }
              className={inputClass}
            />

            {data.signature && (
              <p className="mt-2 text-xs text-green-600">
                Selected: {data.signature.name}
              </p>
            )}
          </div>

        </div>
      </Section>

    </div>
  );
}
