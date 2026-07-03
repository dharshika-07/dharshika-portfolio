from typing import Any


def api_response(
    success: bool = True,
    message: str = "Success",
    data: Any | None = None,
    errors: Any | None = None,
) -> dict[str, Any]:
    return {
        "success": success,
        "message": message,
        "data": data,
        "errors": errors,
    }
