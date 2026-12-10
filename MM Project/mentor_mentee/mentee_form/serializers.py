
from rest_framework import serializers
from django.db import transaction
from django.core.validators import RegexValidator

from .models import (
    StudentProfile,
    EducationRecord,
    Sibling,
    InterestOption,
)


# --------------------------------------------------
# 1. EDUCATION RECORD SERIALIZER
# --------------------------------------------------

class EducationRecordSerializer(serializers.ModelSerializer):

    class Meta:
        model = EducationRecord
        fields = [
            "id",
            "education",
            "school_name",
            "pass_out_year",
            "percentage",
        ]
        read_only_fields = ["id"]


# --------------------------------------------------
# 2. SIBLING SERIALIZER
# --------------------------------------------------

class SiblingSerializer(serializers.ModelSerializer):

    class Meta:
        model = Sibling
        fields = [
            "id",
            "relationship",
            "name",
            "age",
            "currently_doing",
        ]
        read_only_fields = ["id"]


# --------------------------------------------------
# 3. INTERESTS FIELD
# --------------------------------------------------

class InterestsField(serializers.Field):

    def to_internal_value(self, data):

        if not isinstance(data, list):
            raise serializers.ValidationError(
                "Interests must be provided as a list."
            )

        names = []

        for item in data:

            if not isinstance(item, str):
                raise serializers.ValidationError(
                    "Each interest must be a text value."
                )

            name = item.strip()

            if name and name not in names:
                names.append(name)

        return names

    def to_representation(self, value):
        return [interest.name for interest in value.all()]


# --------------------------------------------------
# 4. NULLABLE BOOLEAN FIELD
# --------------------------------------------------

class NullableBooleanField(serializers.BooleanField):

    def to_internal_value(self, data):

        if data is None or data == "":
            return None

        return super().to_internal_value(data)


# --------------------------------------------------
# 5. MAIN STUDENT PROFILE SERIALIZER
# --------------------------------------------------

class StudentProfileSerializer(serializers.ModelSerializer):

    education_records = EducationRecordSerializer(
        many=True,
        required=False,
    )

    siblings = SiblingSerializer(
        many=True,
        required=False,
    )

    interests = InterestsField(required=False)

    has_physical_disability = NullableBooleanField(
        required=False,
        allow_null=True,
    )

    living_in_rented_home = NullableBooleanField(
        required=False,
        allow_null=True,
    )

    has_siblings = NullableBooleanField(
        required=False,
        allow_null=True,
    )

    aadhaar_number = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
        max_length=12,
    )

    class Meta:

        model = StudentProfile

        fields = [
            "id",
            "status",
            "completed_step",
            "created_at",
            "updated_at",
            "submitted_at",

            # Student profile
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

            # Contact
            "phone_number",
            "alternate_phone",
            "email",
            "college_email",

            # Parents / Guardians
            "father_guardian_name",
            "father_occupation",
            "father_phone",
            "father_email",
            "mother_name",
            "mother_occupation",
            "mother_phone",
            "mother_email",

            # Address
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

            # Files
            "profile_photo",
            "signature",

            # Personal details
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

            # Family
            "family_income",
            "living_in_rented_home",
            "deceased_parent",
            "has_siblings",
            "additional_details",

            # Related records
            "education_records",
            "siblings",
        ]

        read_only_fields = [
            "id",
            "status",
            "completed_step",
            "created_at",
            "updated_at",
            "submitted_at",
        ]

    # --------------------------------------------------
    # VALIDATION
    # --------------------------------------------------

    def validate_aadhaar_number(self, value):

        if value and not value.isdigit():
            raise serializers.ValidationError(
                "Aadhaar number must contain only digits."
            )

        if value and len(value) != 12:
            raise serializers.ValidationError(
                "Aadhaar number must contain exactly 12 digits."
            )

        return value

    def validate_admission_number(self, value):
        return value or None

    def validate_registration_number(self, value):
        return value or None

    # --------------------------------------------------
    # INTEREST HELPERS
    # --------------------------------------------------

    @staticmethod
    def get_interest_objects(names):

        interest_objects = []

        for name in names:

            interest, created = InterestOption.objects.get_or_create(
                category=InterestOption.Category.HOBBIES,
                name=name,
            )

            interest_objects.append(interest)

        return interest_objects

    # --------------------------------------------------
    # CREATE
    # --------------------------------------------------

    @transaction.atomic
    def create(self, validated_data):

        education_data = validated_data.pop(
            "education_records", []
        )

        siblings_data = validated_data.pop(
            "siblings", []
        )

        interests_data = validated_data.pop(
            "interests", []
        )

        student = StudentProfile.objects.create(
            **validated_data
        )

        # Interests
        interest_objects = self.get_interest_objects(
            interests_data
        )

        student.interests.set(interest_objects)

        # Education records
        for education in education_data:

            EducationRecord.objects.create(
                student=student,
                **education
            )

        # Siblings
        for sibling in siblings_data:

            Sibling.objects.create(
                student=student,
                **sibling
            )

        return student

    # --------------------------------------------------
    # UPDATE
    # --------------------------------------------------

    @transaction.atomic
    def update(self, instance, validated_data):

        education_data = validated_data.pop(
            "education_records", None
        )

        siblings_data = validated_data.pop(
            "siblings", None
        )

        interests_data = validated_data.pop(
            "interests", None
        )

        # Update ordinary fields
        for attribute, value in validated_data.items():

            setattr(instance, attribute, value)

        instance.save()

        # Update interests
        if interests_data is not None:

            interest_objects = self.get_interest_objects(
                interests_data
            )

            instance.interests.set(interest_objects)

        # Replace education records
        if education_data is not None:

            instance.education_records.all().delete()

            for education in education_data:

                EducationRecord.objects.create(
                    student=instance,
                    **education
                )

        # Replace siblings
        if siblings_data is not None:

            instance.siblings.all().delete()

            for sibling in siblings_data:

                Sibling.objects.create(
                    student=instance,
                    **sibling
                )

        return instance
