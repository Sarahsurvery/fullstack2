from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_async_session
from app.core.security import verify_token
from app.services.auth_service import get_user_by_id


security = HTTPBearer()


async def get_current_user_id(credentials: HTTPAuthorizationCredentials = Depends(security),
                             db: AsyncSession = Depends(get_async_session)):
    """Dependency to get the current user ID from the token."""
    user_id = verify_token(credentials.credentials, 
                          HTTPException(
                              status_code=status.HTTP_401_UNAUTHORIZED,
                              detail="Could not validate credentials",
                              headers={"WWW-Authenticate": "Bearer"},
                          ))
    return user_id