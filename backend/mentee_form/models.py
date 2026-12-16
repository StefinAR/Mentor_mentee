
from django.db import models
from django.conf import settings
from django.core.validators import RegexValidator
import secured_fields

class StudentProfile(models.Model):

    # Registration status
    class Status(models.TextChoices):
        DRAFT = "DRAFT", "Draft"
        SUBMITTED = "SUBMITTED", "Submitted"
        REVIEWED = "REVIEWED", "Reviewed"

    class Gender(models.TextChoices):
        MALE = "Male", "Male"
        FEMALE = "Female", "Female"
        OTHER = "Other", "Other"

    class Residence(models.TextChoices):
        HOSTELLER = "Hosteller", "Hosteller"
        DAY_SCHOLAR = "Day Scholar", "Day Scholar"

    class ParentStatus(models.TextChoices):
        NEITHER = "Neither", "Neither"
        FATHER = "Father", "Father"
        MOTHER = "Mother", "Mother"
        BOTH = "Both", "Both"

    # Account association
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="mentee_profile"
    )

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="created_mentee_profiles"
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.DRAFT
    )

    completed_step = models.PositiveSmallIntegerField(default=0)

    # PAGE 4: STUDENT PROFILE

    student_name = models.CharField(max_length=150, blank=True)
    department = models.CharField(max_length=100, blank=True)
    batch = models.CharField(max_length=50, blank=True)

    gender = models.CharField(
        max_length=20,
        choices=Gender.choices,
        blank=True
    )

    date_of_birth = models.DateField(null=True, blank=True)
    date_of_joining = models.DateField(null=True, blank=True)

    admission_number = models.CharField(
        max_length=50, unique=True, null=True, blank=True
    )

    registration_number = models.CharField(
        max_length=50, unique=True, null=True, blank=True
    )

    languages_known = models.TextField(blank=True)
    qualification_index = models.TextField(blank=True)

    religion_caste = models.CharField(max_length=150, blank=True)

    phone_number = models.CharField(max_length=15, blank=True)
    alternate_phone = models.CharField(max_length=15, blank=True)

    email = models.EmailField(blank=True)
    college_email = models.EmailField(blank=True)

    profile_photo = models.ImageField(
        upload_to="student_photos/",
        null=True,
        blank=True
    )

    signature = models.ImageField(
        upload_to="student_signatures/",
        null=True,
        blank=True
    )

    # Father / Guardian details

    father_guardian_name = models.CharField(max_length=150, blank=True)
    father_occupation = models.CharField(max_length=100, blank=True)
    father_phone = models.CharField(max_length=15, blank=True)
    father_email = models.EmailField(blank=True)

    # Mother details

    mother_name = models.CharField(max_length=150, blank=True)
    mother_occupation = models.CharField(max_length=100, blank=True)
    mother_phone = models.CharField(max_length=15, blank=True)
    mother_email = models.EmailField(blank=True)

    # Address

    house_number = models.CharField(max_length=50, blank=True)
    house_name = models.CharField(max_length=150, blank=True)
    post_office = models.CharField(max_length=100, blank=True)
    village = models.CharField(max_length=100, blank=True)
    street = models.CharField(max_length=150, blank=True)
    town = models.CharField(max_length=100, blank=True)
    taluk = models.CharField(max_length=100, blank=True)
    district = models.CharField(max_length=100, blank=True)
    state = models.CharField(max_length=100, blank=True)
    pin_code = models.CharField(max_length=10, blank=True)

    distance_from_college = models.CharField(max_length=50, blank=True)

    residence_type = models.CharField(
        max_length=20,
        choices=Residence.choices,
        blank=True
    )

    # PAGE 5: PERSONAL DETAILS

    height = models.DecimalField(
        max_digits=5, decimal_places=2,
        null=True, blank=True
    )

    weight = models.DecimalField(
        max_digits=5, decimal_places=2,
        null=True, blank=True
    )

    blood_group = models.CharField(max_length=5, blank=True)

    aadhaar_number = secured_fields.EncryptedCharField(
        max_length=12,
        blank=True,
        validators=[
            RegexValidator(
                regex=r"^\d{12}$",
                message="Enter a valid 12-digit Aadhaar number."
            )
        ]
    )

    has_physical_disability = models.BooleanField(
        null=True, blank=True
    )

    disability_details = models.TextField(blank=True)

    # Interests, skills, hobbies and clubs

    interests = models.ManyToManyField(
        "InterestOption",
        blank=True,
        related_name="students"
    )

    other_interests = models.TextField(blank=True)

    awards = models.TextField(blank=True)
    strengths = models.TextField(blank=True)
    weaknesses = models.TextField(blank=True)

    # PAGE 6: FAMILY DETAILS

    family_income = models.CharField(max_length=100, blank=True)

    living_in_rented_home = models.BooleanField(
        null=True, blank=True
    )

    deceased_parent = models.CharField(
        max_length=20,
        choices=ParentStatus.choices,
        blank=True
    )

    has_siblings = models.BooleanField(null=True, blank=True)

    additional_details = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    submitted_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return self.student_name or f"Student Profile {self.pk}"


# INTEREST OPTIONS

class InterestOption(models.Model):

    class Category(models.TextChoices):
        SUBJECT = "SUBJECT", "Interested Subjects"
        ARTS = "ARTS", "Arts"
        SPORTS = "SPORTS", "Sports/Games"
        CLUBS = "CLUBS", "Clubs"
        SKILLS = "SKILLS", "Skills"
        HOBBIES = "HOBBIES", "Hobbies"
        SOFT_SKILLS = "SOFT_SKILLS", "Soft Skills"

    category = models.CharField(
        max_length=20,
        choices=Category.choices
    )

    name = models.CharField(max_length=100)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["category", "name"],
                name="unique_interest_per_category"
            )
        ]

    def __str__(self):
        return f"{self.category}: {self.name}"


# EDUCATIONAL DETAILS

class EducationRecord(models.Model):

    student = models.ForeignKey(
        StudentProfile,
        on_delete=models.CASCADE,
        related_name="education_records"
    )

    education = models.CharField(max_length=100, blank=True)
    school_name = models.CharField(max_length=200, blank=True)
    pass_out_year = models.PositiveSmallIntegerField(
        null=True, blank=True
    )
    percentage = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        null=True,
        blank=True
    )

    def __str__(self):
        return self.education or "Education Record"


# SIBLING DETAILS

class Sibling(models.Model):

    student = models.ForeignKey(
        StudentProfile,
        on_delete=models.CASCADE,
        related_name="siblings"
    )

    relationship = models.CharField(max_length=50, blank=True)
    name = models.CharField(max_length=150, blank=True)
    age = models.PositiveSmallIntegerField(null=True, blank=True)
    currently_doing = models.CharField(max_length=150, blank=True)

    def __str__(self):
        return self.name or "Sibling"
