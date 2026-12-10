
from django.urls import path

from . import api_views
from . import csrf_views
from .api_views import csrf_cookie

urlpatterns = [
    path("csrf/", csrf_cookie, name="csrf"),
    # Keep your existing URL patterns here
]

urlpatterns = [

    path(
        "health/",
        api_views.health_check,
        name="health-check",
    ),

    path(
        "csrf/",
        csrf_views.get_csrf_token,
        name="csrf-token",
    ),

    path(
        "mentee/profile/",
        api_views.mentee_profile_api,
        name="mentee-profile-api",
    ),

    path(
        "mentee/submit/",
        api_views.submit_mentee_form,
        name="submit-mentee-form",
    ),

]
