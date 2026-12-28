from getpass import getpass

from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.management.base import BaseCommand, CommandError

from portal.models import Account


class Command(BaseCommand):
    help = "Create an office login, or set a new password for one. The password is typed here and never shown."

    def add_arguments(self, parser):
        parser.add_argument("admin_id", help="What they type as Admin ID, for example: owner")
        parser.add_argument("name", help='The name that history shows, for example: "Office"')

    def handle(self, admin_id, name, **options):
        admin_id = admin_id.strip().lower()
        existing = Account.objects.filter(login_id=admin_id).first()
        if existing and existing.role != Account.ADMIN:
            raise CommandError(f"{admin_id} is a customer.")
        password = getpass("Password: ")
        if password != getpass("Password again: "):
            raise CommandError("The two passwords are different. Nothing was saved.")
        account = existing or Account(login_id=admin_id, role=Account.ADMIN)
        account.name = name
        try:
            validate_password(password, account)
        except ValidationError as problem:
            raise CommandError(" ".join(problem.messages)) from None
        account.set_password(password)
        account.save()
        self.stdout.write(self.style.SUCCESS(f"Admin {admin_id} can log in now."))
