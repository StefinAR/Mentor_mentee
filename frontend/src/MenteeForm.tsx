
import { useEffect, useState } from "react";

import StudentProfile from "./pages/StudentProfile";
import PersonalDetails from "./pages/PersonalDetails";
import EducationFamily from "./pages/EducationFamily";
import Review from "./pages/Review";

import {
  initialStudentData,
  initialPersonalDetailsData,
  initialEducationFamilyData,
  initialEducationRecord,
  type StudentProfileData,
  type PersonalDetailsData,
  type EducationFamilyData,
  type MenteeProfileResponse,
} from "./types/student";

import {
  initializeCSRF,
  getMenteeProfile,
  saveMenteeDraft,
  submitMenteeForm,
} from "./services/api";

import {
  buildMenteePayload,
  mapBackendToFrontend,
} from "./services/menteeService";


export interface MenteeFormData {
  student: StudentProfileData;
  personal: PersonalDetailsData;
  educationFamily: EducationFamilyData;
}


const initialFormData: MenteeFormData = {

  student: { ...initialStudentData },

  personal: { ...initialPersonalDetailsData },

  educationFamily: {
    ...initialEducationFamilyData,

    education_records: [
      { ...initialEducationRecord },
    ],

    siblings: [],
  },
};


const steps = [
  "Student Profile",
  "Personal Details",
  "Education & Family",
  "Review & Submit",
];


export default function MenteeForm() {

  const [currentStep, setCurrentStep] = useState(0);

  const [formData, setFormData] =
    useState<MenteeFormData>(initialFormData);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");


  // --------------------------------------------------
  // LOAD EXISTING PROFILE
  // --------------------------------------------------

  useEffect(() => {

    async function loadProfile() {

      try {

        setLoading(true);

        await initializeCSRF();

        const response = await getMenteeProfile();

        const profile: MenteeProfileResponse =
          response.data;

        setFormData(
          mapBackendToFrontend(profile)
        );

        if (profile.status === "SUBMITTED" ||
            profile.status === "REVIEWED") {

          setSubmitted(true);
        }

      } catch (err: any) {

        if (err.response?.status === 401) {

          setError(
            "You must log in before accessing the mentee form."
          );

        } else {

          setError(
            err.response?.data?.message ||
            "Unable to load mentee profile."
          );
        }

      } finally {

        setLoading(false);

      }
    }

    loadProfile();

  }, []);


  // --------------------------------------------------
  // UPDATE FORM SECTIONS
  // --------------------------------------------------

  function updateSection<K extends keyof MenteeFormData>(
    section: K,
    data: MenteeFormData[K]
  ) {

    setFormData(previous => ({
      ...previous,
      [section]: data,
    }));

  }


  // --------------------------------------------------
  // SAVE DRAFT
  // --------------------------------------------------

  async function handleSaveDraft() {

    try {

      setSaving(true);

      setError("");
      setMessage("");

      const payload = buildMenteePayload(formData);

      const response = await saveMenteeDraft(payload);

      setMessage(
        response.message || "Draft saved successfully."
      );

    } catch (err: any) {

      if (err.response?.status === 401) {

        setError("Your session has expired. Please log in again.");

      } else if (err.response?.status === 403) {

        setError(
          err.response?.data?.message ||
          "You cannot edit this submitted form."
        );

      } else {

        setError(
          err.response?.data?.message ||
          JSON.stringify(err.response?.data?.errors) ||
          "Failed to save draft."
        );
      }

    } finally {

      setSaving(false);

    }

  }


  // --------------------------------------------------
  // SUBMIT FORM
  // --------------------------------------------------

  async function handleSubmit() {

    const confirmed = window.confirm(
      "Are you sure you want to submit your mentee form? You will not be able to edit it afterwards."
    );

    if (!confirmed) return;

    try {

      setSubmitting(true);

      setError("");
      setMessage("");

      const payload = buildMenteePayload(formData);

      const response = await submitMenteeForm(payload);

      setSubmitted(true);

      setMessage(
        response.message ||
        "Mentee form submitted successfully."
      );

    } catch (err: any) {

      if (err.response?.status === 400) {

        setError(
          JSON.stringify(
            err.response.data.errors ||
            err.response.data.message
          )
        );

      } else if (err.response?.status === 401) {

        setError("Your session has expired. Please log in again.");

      } else {

        setError("Unable to submit the mentee form.");
      }

    } finally {

      setSubmitting(false);

    }

  }


  // --------------------------------------------------
  // NAVIGATION
  // --------------------------------------------------

  function nextStep() {

    setCurrentStep(previous =>
      Math.min(previous + 1, steps.length - 1)
    );

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

  }


  function previousStep() {

    setCurrentStep(previous =>
      Math.max(previous - 1, 0)
    );

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

  }


  function goToStep(index: number) {

    if (index <= currentStep && !submitted) {

      setCurrentStep(index);

      window.scrollTo({
        top: 0,
        behavior: "instant",
      });

    }

  }


  const progress =
    ((currentStep + 1) / steps.length) * 100;


  // --------------------------------------------------
  // LOADING SCREEN
  // --------------------------------------------------

  if (loading) {

    return (

      <div className="flex min-h-screen items-center justify-center bg-slate-50">

        <div className="text-center">

          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />

          <p className="text-sm text-slate-600">
            Loading mentee profile...
          </p>

        </div>

      </div>

    );

  }


  // --------------------------------------------------
  // MAIN FORM
  // --------------------------------------------------

  return (

    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}

      <header className="border-b border-slate-200 bg-white px-6 py-5">

        <div className="mx-auto max-w-6xl">

          <h1 className="text-xl font-bold text-slate-900">
            Mentor-Mentee Portal
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Student Registration Form
          </p>

        </div>

      </header>


      <main
        className="mx-auto max-w-6xl px-4 py-8"
        style={{ overflowAnchor: "none" }}
      >

        {/* STATUS MESSAGES */}

        {error && (

          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

            {error}

          </div>

        )}

        {message && (

          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">

            {message}

          </div>

        )}

        {submitted && (

          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4">

            <p className="font-semibold text-green-800">
              Form submitted successfully.
            </p>

            <p className="mt-1 text-sm text-green-700">
              Your mentee registration is now locked for editing.
            </p>

          </div>

        )}


        {/* PROGRESS */}

        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">

          <div className="mb-3 flex justify-between">

            <span className="text-sm font-semibold text-slate-800">
              {steps[currentStep]}
            </span>

            <span className="text-sm text-slate-500">
              Step {currentStep + 1} of {steps.length}
            </span>

          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-100">

            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />

          </div>

        </div>


        {/* STEP NAVIGATION */}

        <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4">

          {steps.map((step, index) => (

            <button
              key={step}
              type="button"
              disabled={index > currentStep || submitted}
              onClick={() => goToStep(index)}
              className={`rounded-xl px-2 py-3 text-xs font-medium transition sm:text-sm ${
                currentStep === index
                  ? "bg-blue-600 text-white"
                  : index < currentStep
                  ? "border border-blue-200 bg-blue-50 text-blue-700"
                  : "cursor-not-allowed border border-slate-200 bg-white text-slate-400"
              }`}
            >

              {index + 1}. {step}

            </button>

          ))}

        </div>


        {/* FORM PAGES */}

        <fieldset
          disabled={submitted}
          className="min-w-0"
        >

          {currentStep === 0 && (

            <StudentProfile
              data={formData.student}
              onChange={data =>
                updateSection("student", data)
              }
            />

          )}


          {currentStep === 1 && (

            <PersonalDetails
              data={formData.personal}
              onChange={data =>
                updateSection("personal", data)
              }
            />

          )}


          {currentStep === 2 && (

            <EducationFamily
              data={formData.educationFamily}
              onChange={data =>
                updateSection("educationFamily", data)
              }
            />

          )}


          {currentStep === 3 && (

            <Review
              data={formData}
              onEdit={setCurrentStep}
            />

          )}

        </fieldset>


        {/* FORM ACTIONS */}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">

          <button
            type="button"
            onClick={previousStep}
            disabled={
              currentStep === 0 ||
              saving ||
              submitting ||
              submitted
            }
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >

            ← Previous

          </button>


          <div className="flex flex-wrap gap-3">

            {!submitted && (

              <button
                type="button"
                onClick={handleSaveDraft}
                disabled={saving || submitting}
                className="rounded-xl border border-blue-300 bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 disabled:opacity-50"
              >

                {saving ? "Saving..." : "Save Draft"}

              </button>

            )}


            {!submitted && currentStep < 3 && (

              <button
                type="button"
                onClick={nextStep}
                disabled={saving || submitting}
                className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
              >

                Next →

              </button>

            )}


            {!submitted && currentStep === 3 && (

              <button
                type="button"
                onClick={handleSubmit}
                disabled={saving || submitting}
                className="rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
              >

                {submitting ? "Submitting..." : "Submit Form"}

              </button>

            )}

          </div>

        </div>

      </main>

    </div>

  );

}
