
from django.contrib.auth.decorators import login_required
from django.shortcuts import render, redirect
from django.contrib import messages

from .models import StudentProfile
from .forms import (
    StudentProfileForm,
    PersonalDetailsForm,
    FamilyDetailsForm,
)


FORM_STEPS = {
    1: {
        "title": "Student Profile",
        "form": StudentProfileForm,
        "template": "mentee_form/student_profile.html",
    },
    2: {
        "title": "Personal Details",
        "form": PersonalDetailsForm,
        "template": "mentee_form/personal_details.html",
    },
    3: {
        "title": "Education and Family Details",
        "form": FamilyDetailsForm,
        "template": "mentee_form/education_family.html",
    },
}


@login_required
def mentee_dashboard(request):
    profile, created = StudentProfile.objects.get_or_create(
        user=request.user,
        defaults={"status": StudentProfile.Status.DRAFT},
    )

    return render(
        request,
        "mentee_form/dashboard.html",
        {"profile": profile},
    )


@login_required
def mentee_form_step(request, step):
    if step not in FORM_STEPS:
        return redirect("mentee_dashboard")

    profile, created = StudentProfile.objects.get_or_create(
        user=request.user,
        defaults={"status": StudentProfile.Status.DRAFT},
    )

    # Submitted profiles cannot be edited by students.
    if profile.status != StudentProfile.Status.DRAFT:
        messages.info(request, "Your form has already been submitted.")
        return redirect("mentee_dashboard")

    step_data = FORM_STEPS[step]
    FormClass = step_data["form"]

    if request.method == "POST":
        form = FormClass(
            request.POST,
            request.FILES,
            instance=profile,
        )

        if form.is_valid():
            form.save()

            profile.completed_step = max(
                profile.completed_step,
                step,
            )
            profile.save(update_fields=[
                "completed_step",
                "updated_at",
            ])

            messages.success(
                request,
                "Your progress has been saved."
            )

            if step < 3:
                return redirect(
                    "mentee_form_step",
                    step=step + 1,
                )

            return redirect("mentee_dashboard")

    else:
        form = FormClass(instance=profile)

    return render(
        request,
        step_data["template"],
        {
            "form": form,
            "profile": profile,
            "step": step,
            "title": step_data["title"],
        },
    )
