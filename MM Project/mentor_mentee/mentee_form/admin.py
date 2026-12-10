
from django.contrib import admin

from .models import (
    StudentProfile,
    InterestOption,
    EducationRecord,
    Sibling,
)


class EducationRecordInline(admin.TabularInline):
    model = EducationRecord
    extra = 0


class SiblingInline(admin.TabularInline):
    model = Sibling
    extra = 0


@admin.register(InterestOption)
class InterestOptionAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "category")
    list_filter = ("category",)
    search_fields = ("name",)


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = (
        "student_name",
        "department",
        "batch",
        "status",
        "updated_at",
    )

    list_filter = (
        "status",
        "department",
        "batch",
        "gender",
    )

    search_fields = (
        "student_name",
        "admission_number",
        "registration_number",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
        "submitted_at",
    )

    # Do not expose Aadhaar numbers in the admin interface.
    exclude = ("aadhaar_number",)

    inlines = [
        EducationRecordInline,
        SiblingInline,
    ]
