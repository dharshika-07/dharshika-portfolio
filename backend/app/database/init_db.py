from backend.app.database.base import Base
from backend.app.database.session import engine


def init_db() -> None:
    Base.metadata.create_all(bind=engine)
