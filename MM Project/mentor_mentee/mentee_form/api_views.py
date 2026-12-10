
import json

from django.utils import timezone
from django.db import transaction
from django.http import JsonResponse

from rest_framework.decorators import (
    api_view,
    permission_classes,
    parser_classes,
)
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.parsers import (
    JSONParser,
    MultiPartParser,
    FormParser,
)
from rest_framework.response import Response
from rest_framework import status

from .models import StudentProfile
from .serializers import StudentProfileSerializer

from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie

@ensure_csrf_cookie
def csrf_cookie(request):
    return JsonResponse({"detail": "CSRF cookie set"})

# --------------------------------------------------
# 1. API HEALTH CHECK
# --------------------------------------------------

@api_view(["GET"])
@permission_classes([AllowAny])
def health_check(request):

    return Response({
        "status": "success",
        "message": "Django API is running!"
    })


# --------------------------------------------------
# 2. EXTRACT FORM DATA
# --------------------------------------------------

def get_form_payload(request):

    # Multipart requests contain JSON in the "data" field.
    if "data" in request.data:

        try:
            payload = json.loads(request.data["data"])

        except (json.JSONDecodeError, TypeError):
            raise ValueError("Invalid JSON form data.")

    else:
        payload = request.data.copy()

    if not isinstance(payload, dict):
        raise ValueError("Form data must be a JSON object.")

    # Attach uploaded files.
    for field in ["profile_photo", "signature"]:

        uploaded_file = request.FILES.get(field)

        if uploaded_file:
            payload[field] = uploaded_file

    return payload


# --------------------------------------------------
# 3. GET / SAVE / UPDATE MENTEE PROFILE
# --------------------------------------------------

@api_view(["GET", "PATCH", "PUT"])
@permission_classes([IsAuthenticated])
@parser_classes([
    JSONParser,
    MultiPartParser,
    FormParser,
])
def mentee_profile_api(request):

    profile, created = StudentProfile.objects.get_or_create(
        user=request.user,
        defaults={
            "status": StudentProfile.Status.DRAFT,
        }
    )

    # GET PROFILE

    if request.method == "GET":

        serializer = StudentProfileSerializer(profile)

        return Response({
            "status": "success",
            "created": created,
            "data": serializer.data,
        })

    # Only drafts can be edited.

    if profile.status != StudentProfile.Status.DRAFT:

        return Response({
            "status": "error",
            "message": "This form has already been submitted."
        }, status=status.HTTP_403_FORBIDDEN)

    # Extract payload.

    try:
        payload = get_form_payload(request)

    except ValueError as error:

        return Response({
            "status": "error",
            "message": str(error),
        }, status=status.HTTP_400_BAD_REQUEST)

    serializer = StudentProfileSerializer(
        profile,
        data=payload,
        partial=True,
    )

    if not serializer.is_valid():

        return Response({
            "status": "error",
            "errors": serializer.errors,
        }, status=status.HTTP_400_BAD_REQUEST)

    # Save draft.

    with transaction.atomic():

        profile = serializer.save()

        profile.status = StudentProfile.Status.DRAFT

        profile.save(update_fields=[
            "status",
            "updated_at",
        ])

    return Response({
        "status": "success",
        "message": "Draft saved successfully.",
        "data": StudentProfileSerializer(profile).data,
    }, status=status.HTTP_200_OK)


# --------------------------------------------------
# 4. SUBMIT MENTEE FORM
# --------------------------------------------------

@api_view(["POST"])
@permission_classes([IsAuthenticated])
@parser_classes([
    JSONParser,
    MultiPartParser,
    FormParser,
])
def submit_mentee_form(request):

    profile, created = StudentProfile.objects.get_or_create(
        user=request.user,
        defaults={
            "status": StudentProfile.Status.DRAFT,
        }
    )

    if profile.status != StudentProfile.Status.DRAFT:

        return Response({
            "status": "error",
            "message": "This form has already been submitted."
        }, status=status.HTTP_400_BAD_REQUEST)

    try:
        payload = get_form_payload(request)

    except ValueError as error:

        return Response({
            "status": "error",
            "message": str(error),
        }, status=status.HTTP_400_BAD_REQUEST)

    serializer = StudentProfileSerializer(
        profile,
        data=payload,
        partial=True,
    )

    if not serializer.is_valid():

        return Response({
            "status": "error",
            "errors": serializer.errors,
        }, status=status.HTTP_400_BAD_REQUEST)

    with transaction.atomic():

        profile = serializer.save()

        profile.status = StudentProfile.Status.SUBMITTED
        profile.submitted_at = timezone.now()

        profile.save(update_fields=[
            "status",
            "submitted_at",
            "updated_at",
        ])

    return Response({
        "status": "success",
        "message": "Mentee form submitted successfully.",
        "data": StudentProfileSerializer(profile).data,
    }, status=status.HTTP_200_OK)
