from sqlalchemy.orm import Session

from backend.app.core.config import settings


def seed_super_admin(db: Session) -> None:
    if not settings.SUPER_ADMIN_EMAIL or not settings.SUPER_ADMIN_PASSWORD:
        return

    # Create the super admin here after the user model is added.
    return None
