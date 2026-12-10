
from django import forms
from .models import (
    StudentProfile,
    EducationRecord,
    Sibling,
)


class StudentProfileForm(forms.ModelForm):
    """Page 4: Student profile and contact details."""

    class Meta:
        model = StudentProfile
        fields = [
            "student_name",
            "department",
            "batch",
            "gender",
            "date_of_birth",
            "date_of_joining",
            "admission_number",
            "registration_number",
            "languages_known",
            "qualification_index",
            "religion_caste",
            "phone_number",
            "alternate_phone",
            "email",
            "college_email",
            "profile_photo",
            "signature",
            "father_guardian_name",
            "father_occupation",
            "father_phone",
            "father_email",
            "mother_name",
            "mother_occupation",
            "mother_phone",
            "mother_email",
            "house_number",
            "house_name",
            "post_office",
            "village",
            "street",
            "town",
            "taluk",
            "district",
            "state",
            "pin_code",
            "distance_from_college",
            "residence_type",
        ]

        widgets = {
            "date_of_birth": forms.DateInput(attrs={"type": "date"}),
            "date_of_joining": forms.DateInput(attrs={"type": "date"}),
        }


class PersonalDetailsForm(forms.ModelForm):
    """Page 5: Personal details and interests."""

    class Meta:
        model = StudentProfile
        fields = [
            "height",
            "weight",
            "blood_group",
            "aadhaar_number",
            "has_physical_disability",
            "disability_details",
            "interests",
            "other_interests",
            "awards",
            "strengths",
            "weaknesses",
        ]

        widgets = {
            "interests": forms.CheckboxSelectMultiple(),
            "aadhaar_number": forms.PasswordInput(
                render_value=False,
                attrs={"autocomplete": "off"},
            ),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        self.fields["interests"].queryset = (
            self.fields["interests"].queryset.order_by("category", "name")
        )


class FamilyDetailsForm(forms.ModelForm):
    """Page 6: Family details."""

    class Meta:
        model = StudentProfile
        fields = [
            "family_income",
            "living_in_rented_home",
            "deceased_parent",
            "has_siblings",
            "additional_details",
        ]


class EducationRecordForm(forms.ModelForm):

    class Meta:
        model = EducationRecord
        fields = [
            "education",
            "school_name",
            "pass_out_year",
            "percentage",
        ]


class SiblingForm(forms.ModelForm):

    class Meta:
        model = Sibling
        fields = [
            "relationship",
            "name",
            "age",
            "currently_doing",
        ]
