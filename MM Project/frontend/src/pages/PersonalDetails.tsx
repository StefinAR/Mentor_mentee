
import type { ReactNode } from "react";
import type { PersonalDetailsData } from "../types/student";

interface Props {
  data: PersonalDetailsData;
  onChange: (data: PersonalDetailsData) => void;
}

type InterestCategory = {
  title: string;
  options: string[];
};

const interestCategories: InterestCategory[] = [
  {
    title: "Interested Subjects",
    options: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Computer Science",
      "Civics",
      "History",
      "Geography",
      "Environmental Science",
      "Others",
    ],
  },
  {
    title: "Arts",
    options: [
      "Singing",
      "Dancing",
      "Acting",
      "Mimicking",
      "Miming",
      "Drawing",
      "Sketching",
      "Painting",
      "Cartoon Making",
      "Others",
    ],
  },
  {
    title: "Sports / Games",
    options: [
      "Athletics",
      "Cricket",
      "Foot Ball",
      "Volley Ball",
      "Kabaddi",
      "Hockey",
      "Badminton",
      "Kho-Kho",
      "Tennis",
      "Chess",
      "Carrom Board",
      "Others",
    ],
  },
  {
    title: "Clubs",
    options: [
      "IEDC",
      "NCC",
      "NSS",
      "College Magazine",
      "College sports/ arts team",
      "Technical Club of the department",
      "Engineering Societies",
      "NDLI Club",
      "Others",
    ],
  },
  {
    title: "Skills",
    options: [
      "Swimming",
      "Cycling",
      "Hand Crafting",
      "Clay Modelling",
      "Presentation Skills",
      "Debate",
      "Leadership",
      "Others",
    ],
  },
  {
    title: "Hobbies",
    options: [
      "Music",
      "Movies",
      "TV",
      "Gaming",
      "Vlogging/Blogging",
      "Workout",
      "Fishing",
      "Travelling",
      "Stamp Collection",
      "Coin Collection",
      "Others",
    ],
  },
  {
    title: "Soft Skills",
    options: [
      "Word Processing",
      "DBMS",
      "Spread sheet",
      "Presentation",
      "Image Editing",
      "Video Editing",
      "Audio Editing",
      "Doodling",
      "Drafting",
      "Meme Making",
      "Others",
    ],
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className={inputClass}
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`${inputClass} resize-y`}
      />
    </label>
  );
}

function InterestCard({
  category,
  selected,
  onToggle,
}: {
  category: InterestCategory;
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="mb-4 border-b border-slate-100 pb-3 text-sm font-semibold text-slate-800">
        {category.title}
      </h3>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {category.options.map((option) => {
          const value = `${category.title}::${option}`;
          const checked = selected.includes(value);

          return (
            <label
              key={value}
              className={`flex cursor-pointer items-center gap-3 rounded-lg p-2 text-sm transition ${
                checked
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(value)}
                className="h-4 w-4 shrink-0 accent-indigo-600"
              />

              <span>{option}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export default function PersonalDetails({
  data,
  onChange,
}: Props) {
  function update<K extends keyof PersonalDetailsData>(
    field: K,
    value: PersonalDetailsData[K]
  ) {
    onChange({
      ...data,
      [field]: value,
    });
  }

  function toggleInterest(value: string) {
    const updatedInterests = data.interests.includes(value)
      ? data.interests.filter((item) => item !== value)
      : [...data.interests, value];

    update("interests", updatedInterests);
  }

  return (
    <div className="space-y-7">
      {/* Page Heading */}

      <div>
        <p className="text-sm font-semibold tracking-wider text-indigo-600">
          STEP 2 OF 4
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Personal Details
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Provide your physical details, interests, skills and
          personal information.
        </p>
      </div>

      {/* Physical Details */}

      <Section
        title="Physical Details"
        description="Enter your basic physical information."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Height (in cm)"
            value={data.height}
            onChange={(value) => update("height", value)}
            type="number"
            placeholder="e.g. 170"
          />

          <TextField
            label="Weight (in Kg)"
            value={data.weight}
            onChange={(value) => update("weight", value)}
            type="number"
            placeholder="e.g. 65"
          />

          <TextField
            label="Blood Group"
            value={data.blood_group}
            onChange={(value) => update("blood_group", value)}
            placeholder="e.g. O+"
          />

          <TextField
            label="Aadhaar Number"
            value={data.aadhaar_number}
            onChange={(value) =>
              update(
                "aadhaar_number",
                value.replace(/\D/g, "").slice(0, 12)
              )
            }
            type="password"
            placeholder="Enter 12-digit Aadhaar number"
            maxLength={12}
          />
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Aadhaar information should be encrypted and accessible
          only to authorized users on the backend.
        </p>
      </Section>

      {/* Physical Disability */}

      <Section
        title="Physical Disability"
        description="Please indicate whether the student has any physical disability."
      >
        <fieldset>
          <legend className="mb-4 text-sm font-medium text-slate-700">
            Student has any Physical Disability?
          </legend>

          <div className="flex flex-wrap gap-4">
            {[
              { label: "Yes", value: true },
              { label: "No", value: false },
            ].map((option) => (
              <label
                key={option.label}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-5 py-3 text-sm transition ${
                  data.has_physical_disability === option.value
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="physical_disability"
                  checked={
                    data.has_physical_disability === option.value
                  }
                  onChange={() =>
                    update(
                      "has_physical_disability",
                      option.value
                    )
                  }
                  className="h-4 w-4 accent-indigo-600"
                />

                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        {data.has_physical_disability === true && (
          <div className="mt-5">
            <TextArea
              label="Disability Details"
              value={data.disability_details}
              onChange={(value) =>
                update("disability_details", value)
              }
              placeholder="Please provide relevant details..."
            />
          </div>
        )}
      </Section>

      {/* Interests */}

      <Section
        title="Areas of Interest"
        description="Please tick all applicable areas of interest. Multiple selections are allowed."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {interestCategories.map((category) => (
            <InterestCard
              key={category.title}
              category={category}
              selected={data.interests}
              onToggle={toggleInterest}
            />
          ))}
        </div>

        {/* Other Areas */}

        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">
          <TextArea
            label="Mention Other Any Other Area of Interest"
            value={data.other_interests}
            onChange={(value) =>
              update("other_interests", value)
            }
            placeholder="Mention any other areas of interest..."
            rows={3}
          />
        </div>
      </Section>

      {/* Awards */}

      <Section
        title="Awards & Achievements"
        description="Give details of any National / State / District Level Prizes won for the above list."
      >
        <TextArea
          label="Awards and Achievements"
          value={data.awards}
          onChange={(value) => update("awards", value)}
          placeholder="Mention the award, competition, level and year..."
          rows={5}
        />
      </Section>

      {/* Self Assessment */}

      <Section
        title="Self Assessment"
        description="Help your mentor understand your strengths and areas for improvement."
      >
        <div className="space-y-5">
          <TextArea
            label="Strengths"
            value={data.strengths}
            onChange={(value) => update("strengths", value)}
            placeholder="Describe your strengths..."
            rows={4}
          />

          <TextArea
            label="Weaknesses"
            value={data.weaknesses}
            onChange={(value) => update("weaknesses", value)}
            placeholder="Describe areas where you would like to improve..."
            rows={4}
          />
        </div>
      </Section>
    </div>
  );
}
