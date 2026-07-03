from fastapi import APIRouter

from backend.app.core.response import api_response


router = APIRouter()


@router.get("")
async def health_check() -> dict:
    return api_response(message="API is healthy", data={"status": "ok"})
