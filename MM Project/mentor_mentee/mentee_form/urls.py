
from django.urls import path
from . import views

urlpatterns = [
    path(
        "",
        views.mentee_dashboard,
        name="mentee_dashboard",
    ),

    path(
        "step/<int:step>/",
        views.mentee_form_step,
        name="mentee_form_step",
    ),
]
