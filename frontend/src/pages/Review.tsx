
import type { ReactNode } from "react";
import type { MenteeFormData } from "../MenteeForm";

interface ReviewProps {
  data: MenteeFormData;
  onEdit: (step: number) => void;
}

function Section({
  title,
  step,
  onEdit,
  children,
}: {
  title: string;
  step: number;
  onEdit: (step: number) => void;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          {title}
        </h2>

        <button
          type="button"
          onClick={() => onEdit(step)}
          className="rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
        >
          Edit
        </button>
      </div>

      {children}
    </section>
  );
}

function InfoGrid({
  items,
}: {
  items: { label: string; value: unknown }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {items.map((item) => {
        const value =
          item.value === null ||
          item.value === undefined ||
          item.value === ""
            ? "Not provided"
            : String(item.value);

        return (
          <div key={item.label}>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {item.label}
            </p>
            <p className="mt-1 break-words text-sm font-medium text-slate-800">
              {value}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function TextList({
  title,
  value,
}: {
  title: string;
  value: string | string[];
}) {
  const displayValue = Array.isArray(value)
    ? value.length
      ? value.join(", ")
      : "Not provided"
    : value || "Not provided";

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {title}
      </p>
      <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-800">
        {displayValue}
      </p>
    </div>
  );
}

export default function Review({ data, onEdit }: ReviewProps) {
  const { student, personal, educationFamily } = data;

  const maskedAadhaar = personal.aadhaar_number
    ? `XXXX-XXXX-${personal.aadhaar_number.slice(-4)}`
    : "Not provided";

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Review Your Details
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Review all your information before submitting the form.
        </p>
      </div>

      {/* 1. Student Profile */}
      <Section
        title="Student Profile"
        step={0}
        onEdit={onEdit}
      >
        <div className="space-y-6">

          <InfoGrid
            items={[
              { label: "Student Name", value: student.student_name },
              { label: "Department", value: student.department },
              { label: "Batch", value: student.batch },
              { label: "Gender", value: student.gender },
              { label: "Date of Birth", value: student.date_of_birth },
              { label: "Date of Joining", value: student.date_of_joining },
              { label: "Admission Number", value: student.admission_number },
              { label: "Registration Number", value: student.registration_number },
              { label: "Languages Known", value: student.languages_known },
              { label: "Qualification Index", value: student.qualification_index },
              { label: "Religion / Caste", value: student.religion_caste },
            ]}
          />

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-4 font-semibold text-slate-800">
              Contact Information
            </h3>

            <InfoGrid
              items={[
                { label: "Phone Number", value: student.phone_number },
                { label: "Alternate Phone", value: student.alternate_phone },
                { label: "Personal Email", value: student.email },
                { label: "College Email", value: student.college_email },
              ]}
            />
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-4 font-semibold text-slate-800">
              Father / Guardian Details
            </h3>

            <InfoGrid
              items={[
                { label: "Name", value: student.father_guardian_name },
                { label: "Occupation", value: student.father_occupation },
                { label: "Phone", value: student.father_phone },
                { label: "Email", value: student.father_email },
              ]}
            />
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-4 font-semibold text-slate-800">
              Mother Details
            </h3>

            <InfoGrid
              items={[
                { label: "Name", value: student.mother_name },
                { label: "Occupation", value: student.mother_occupation },
                { label: "Phone", value: student.mother_phone },
                { label: "Email", value: student.mother_email },
              ]}
            />
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-4 font-semibold text-slate-800">
              Permanent Address
            </h3>

            <InfoGrid
              items={[
                { label: "House Number", value: student.house_number },
                { label: "House Name", value: student.house_name },
                { label: "Post Office", value: student.post_office },
                { label: "Village", value: student.village },
                { label: "Street", value: student.street },
                { label: "Town", value: student.town },
                { label: "Taluk", value: student.taluk },
                { label: "District", value: student.district },
                { label: "State", value: student.state },
                { label: "PIN Code", value: student.pin_code },
                {
                  label: "Distance from College",
                  value: student.distance_from_college,
                },
                { label: "Residence Type", value: student.residence_type },
              ]}
            />
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-4 font-semibold text-slate-800">
              Uploaded Documents
            </h3>

            <InfoGrid
              items={[
                {
                  label: "Student Photograph",
                  value: student.profile_photo?.name,
                },
                {
                  label: "Student Signature",
                  value: student.signature?.name,
                },
              ]}
            />
          </div>
        </div>
      </Section>

      {/* 2. Personal Details */}
      <Section
        title="Personal Details"
        step={1}
        onEdit={onEdit}
      >
        <div className="space-y-6">

          <InfoGrid
            items={[
              { label: "Height", value: personal.height },
              { label: "Weight", value: personal.weight },
              { label: "Blood Group", value: personal.blood_group },
              { label: "Aadhaar Number", value: maskedAadhaar },
              {
                label: "Physical Disability",
                value:
                  personal.has_physical_disability === null
                    ? "Not provided"
                    : personal.has_physical_disability
                      ? "Yes"
                      : "No",
              },
            ]}
          />

          {personal.has_physical_disability === true && (
            <TextList
              title="Disability Details"
              value={personal.disability_details}
            />
          )}

          <div className="border-t border-slate-100 pt-5 space-y-5">
            <TextList
              title="Interests and Hobbies"
              value={personal.interests}
            />

            <TextList
              title="Other Interests"
              value={personal.other_interests}
            />

            <TextList
              title="Awards and Achievements"
              value={personal.awards}
            />

            <TextList
              title="Strengths"
              value={personal.strengths}
            />

            <TextList
              title="Weaknesses"
              value={personal.weaknesses}
            />
          </div>
        </div>
      </Section>

      {/* 3. Education and Family */}
      <Section
        title="Education & Family"
        step={2}
        onEdit={onEdit}
      >
        <div className="space-y-6">

          {/* Education */}
          <div>
            <h3 className="mb-4 font-semibold text-slate-800">
              Educational Qualifications
            </h3>

            {educationFamily.education_records.length === 0 ? (
              <p className="text-sm text-slate-500">
                No education records added.
              </p>
            ) : (
              <div className="space-y-4">
                {educationFamily.education_records.map((record, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <h4 className="mb-3 font-medium text-slate-800">
                      Education Record {index + 1}
                    </h4>

                    <InfoGrid
                      items={[
                        { label: "Qualification", value: record.education },
                        { label: "Institution", value: record.school_name },
                        { label: "Year of Passing", value: record.pass_out_year },
                        { label: "Percentage / Grade", value: record.percentage },
                      ]}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Family */}
          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-4 font-semibold text-slate-800">
              Family Information
            </h3>

            <InfoGrid
              items={[
                {
                  label: "Annual Family Income",
                  value: educationFamily.family_income,
                },
                {
                  label: "Living in Rented Home",
                  value: educationFamily.living_in_rented_home,
                },
                {
                  label: "Deceased Parent",
                  value: educationFamily.deceased_parent,
                },
                {
                  label: "Has Siblings",
                  value: educationFamily.has_siblings,
                },
              ]}
            />
          </div>

          {/* Siblings */}
          {educationFamily.has_siblings === "yes" && (
            <div className="border-t border-slate-100 pt-5">
              <h3 className="mb-4 font-semibold text-slate-800">
                Sibling Details
              </h3>

              {educationFamily.siblings.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No sibling details added.
                </p>
              ) : (
                <div className="space-y-4">
                  {educationFamily.siblings.map((sibling, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <h4 className="mb-3 font-medium text-slate-800">
                        Sibling {index + 1}
                      </h4>

                      <InfoGrid
                        items={[
                          { label: "Relationship", value: sibling.relationship },
                          { label: "Name", value: sibling.name },
                          { label: "Age", value: sibling.age },
                          {
                            label: "Currently Doing",
                            value: sibling.currently_doing,
                          },
                        ]}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="border-t border-slate-100 pt-5">
            <TextList
              title="Additional Information"
              value={educationFamily.additional_details}
            />
          </div>
        </div>
      </Section>

      {/* Final notice */}
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
        <p className="text-sm text-blue-800">
          Please verify that all information is correct.
          You can use the Edit buttons above to make changes.
        </p>
      </div>

    </div>
  );
}
