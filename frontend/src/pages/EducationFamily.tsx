
import type {
  EducationFamilyData,
  EducationRecordData,
  SiblingData,
} from "../types/student";

interface Props {
  data: EducationFamilyData;
  onChange: (data: EducationFamilyData) => void;
}

interface SectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

function Section({ title, description, children }: SectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        )}
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}

function Field({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
}: FieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  );
}

interface RadioGroupProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function RadioGroup({ label, value, options, onChange }: RadioGroupProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium text-slate-700">
        {label}
      </legend>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <label
            key={option}
            className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3 text-sm transition ${
              value === option
                ? "border-blue-500 bg-blue-50 text-blue-700"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <input
              type="radio"
              name={label}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="accent-blue-600"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function EducationFamily({ data, onChange }: Props) {
  function update<K extends keyof EducationFamilyData>(
    field: K,
    value: EducationFamilyData[K]
  ) {
    onChange({ ...data, [field]: value });
  }

  function updateEducationRecord(
    index: number,
    field: keyof EducationRecordData,
    value: string
  ) {
    const updatedRecords = data.education_records.map((record, i) =>
      i === index ? { ...record, [field]: value } : record
    );

    update("education_records", updatedRecords);
  }

  function addEducationRecord() {
    update("education_records", [
      ...data.education_records,
      {
        education: "",
        school_name: "",
        pass_out_year: "",
        percentage: "",
      },
    ]);
  }

  function removeEducationRecord(index: number) {
    if (data.education_records.length <= 1) return;

    update(
      "education_records",
      data.education_records.filter((_, i) => i !== index)
    );
  }

  function updateSibling(
    index: number,
    field: keyof SiblingData,
    value: string
  ) {
    const updatedSiblings = data.siblings.map((sibling, i) =>
      i === index ? { ...sibling, [field]: value } : sibling
    );

    update("siblings", updatedSiblings);
  }

  function addSibling() {
    update("siblings", [
      ...data.siblings,
      {
        relationship: "",
        name: "",
        age: "",
        currently_doing: "",
      },
    ]);
  }

  function removeSibling(index: number) {
    update(
      "siblings",
      data.siblings.filter((_, i) => i !== index)
    );
  }

  function handleSiblingChoice(value: string) {
    onChange({
      ...data,
      has_siblings: value,
      siblings:
        value === "yes"
          ? data.siblings.length > 0
            ? data.siblings
            : [
                {
                  relationship: "",
                  name: "",
                  age: "",
                  currently_doing: "",
                },
              ]
          : [],
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Education & Family
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter your previous education and family information.
        </p>
      </div>

      <Section
        title="Educational Qualifications"
        description="Add your previous educational qualifications."
      >
        {data.education_records.map((record, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-200 bg-slate-50 p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800">
                Education Record {index + 1}
              </h3>

              {data.education_records.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeEducationRecord(index)}
                  className="text-sm font-medium text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field
                label="Qualification"
                value={record.education}
                onChange={(value) =>
                  updateEducationRecord(index, "education", value)
                }
                placeholder="e.g. SSLC, Plus Two, Diploma"
              />

              <Field
                label="School / Institution Name"
                value={record.school_name}
                onChange={(value) =>
                  updateEducationRecord(index, "school_name", value)
                }
                placeholder="Enter institution name"
              />

              <Field
                label="Year of Passing"
                value={record.pass_out_year}
                onChange={(value) =>
                  updateEducationRecord(index, "pass_out_year", value)
                }
                placeholder="e.g. 2024"
              />

              <Field
                label="Percentage / Grade"
                value={record.percentage}
                onChange={(value) =>
                  updateEducationRecord(index, "percentage", value)
                }
                placeholder="e.g. 85%"
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addEducationRecord}
          className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
        >
          + Add Education Record
        </button>
      </Section>

      <Section
        title="Family Details"
        description="Provide information about your family."
      >
        <Field
          label="Annual Family Income"
          value={data.family_income}
          onChange={(value) => update("family_income", value)}
          placeholder="Enter annual family income"
        />

        <RadioGroup
          label="Are you living in a rented home?"
          value={data.living_in_rented_home}
          options={["yes", "no"]}
          onChange={(value) => update("living_in_rented_home", value)}
        />

        <RadioGroup
          label="Deceased Parent"
          value={data.deceased_parent}
          options={["Neither", "Father", "Mother", "Both"]}
          onChange={(value) => update("deceased_parent", value)}
        />

        <RadioGroup
          label="Do you have siblings?"
          value={data.has_siblings}
          options={["yes", "no"]}
          onChange={handleSiblingChoice}
        />
      </Section>

      {data.has_siblings === "yes" && (
        <Section
          title="Sibling Details"
          description="Add details about your siblings."
        >
          {data.siblings.map((sibling, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">
                  Sibling {index + 1}
                </h3>

                <button
                  type="button"
                  onClick={() => removeSibling(index)}
                  className="text-sm font-medium text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field
                  label="Relationship"
                  value={sibling.relationship}
                  onChange={(value) =>
                    updateSibling(index, "relationship", value)
                  }
                  placeholder="e.g. Brother, Sister"
                />

                <Field
                  label="Name"
                  value={sibling.name}
                  onChange={(value) => updateSibling(index, "name", value)}
                  placeholder="Enter sibling's name"
                />

                <Field
                  label="Age"
                  value={sibling.age}
                  onChange={(value) => updateSibling(index, "age", value)}
                  placeholder="Enter age"
                />

                <Field
                  label="Currently Doing"
                  value={sibling.currently_doing}
                  onChange={(value) =>
                    updateSibling(index, "currently_doing", value)
                  }
                  placeholder="e.g. Studying, Working"
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addSibling}
            className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            + Add Sibling
          </button>
        </Section>
      )}

      <Section
        title="Additional Information"
        description="Any other family or personal circumstances you want to mention."
      >
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            Additional Details
          </span>
          <textarea
            value={data.additional_details}
            onChange={(e) => update("additional_details", e.target.value)}
            rows={4}
            placeholder="Enter any additional information..."
            className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>
      </Section>
    </div>
  );
}
