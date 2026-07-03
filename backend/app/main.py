from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from backend.app.api.v1.api import api_router
from backend.app.core.config import settings
from backend.app.core.exceptions import AppException
from backend.app.core.response import api_response


app = FastAPI(title=settings.APP_NAME, debug=settings.DEBUG)


@app.exception_handler(AppException)
async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content=api_response(success=False, message=exc.message, errors=exc.errors),
    )


@app.exception_handler(StarletteHTTPException)
async def http_exception_handler(request: Request, exc: StarletteHTTPException) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content=api_response(success=False, message=str(exc.detail)),
    )


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError) -> JSONResponse:
    return JSONResponse(
        status_code=422,
        content=api_response(
            success=False,
            message="Validation error",
            errors=exc.errors(),
        ),
    )


@app.get("/health", tags=["Health"])
async def health_check() -> dict:
    return api_response(message="API is healthy", data={"status": "ok"})


app.include_router(api_router, prefix=settings.API_V1_PREFIX)
