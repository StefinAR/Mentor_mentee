
from django.core.management.base import BaseCommand
from mentee_form.models import InterestOption


INTERESTS = {
    "SUBJECT": [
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

    "ARTS": [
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

    "SPORTS": [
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

    "CLUBS": [
        "IEDC",
        "NCC",
        "NSS",
        "College Magazine",
        "College sports/arts team",
        "Technical Club of the department",
        "Engineering Societies",
        "NDLI Club",
        "Others",
    ],

    "SKILLS": [
        "Swimming",
        "Cycling",
        "Hand Crafting",
        "Clay Modelling",
        "Presentation Skills",
        "Debate",
        "Leadership",
        "Others",
    ],

    "HOBBIES": [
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

    "SOFT_SKILLS": [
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
}


class Command(BaseCommand):
    help = "Populate mentee interest options"

    def handle(self, *args, **kwargs):
        created_count = 0

        for category, options in INTERESTS.items():
            for name in options:
                _, created = InterestOption.objects.get_or_create(
                    category=category,
                    name=name,
                )

                if created:
                    created_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Successfully added {created_count} new interest options."
            )
        )
