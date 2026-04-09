from passlib.context import CryptContext
from datetime import datetime, timedelta, timezone
import jwt
from jose import jwt, JWTError
from fastapi import HTTPException

from ..config import SECRET_KEY, ALGORITHM


pass_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password:str):
    return pass_context.hash(password)

def verify_password(plane_password:str, hash_password:str):
    return pass_context.verify(plane_password,hash_password)

# def create_access_token(data: dict, expires_delta: timedelta | None = None):
#     to_encode = data.copy()
#     if expires_delta:
#         expire = datetime.now(timezone.utc) + expires_delta
#     else:
#         expire = datetime.now(timezone.utc) + timedelta(minutes=30)
#     to_encode.update({"exp": expire})
#     encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
#     return encoded_jwt

def create_access_token(data: dict):
    data["exp"] = datetime.now(timezone.utc) + timedelta(hours=2)
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

def decode_access_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload  
    except JWTError as e:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )
