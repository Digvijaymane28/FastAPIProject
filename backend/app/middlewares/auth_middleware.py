from fastapi import HTTPException, Request, Response
from sqlalchemy import text
from datetime import datetime
from fastapi.responses import JSONResponse

from ..database import engine
from app.services.auth_services import decode_access_token


async def auth_middleware(req : Request, call_next):
    public_routes = ["/login","/register," , "/openapi.json"]
    
    if req.url.path in public_routes:
        return await call_next(req)
    
    auth_header = req.headers.get("Authorization")
    
    # if not auth_header:
    #     return JSONResponse(status_code=401,content={"detail" : "Please login"})
    
    try:
        if(auth_header):
            
            scheme, token = auth_header.split()
            if scheme.lower() != "bearer":
                raise HTTPException(status_code=401, detail="Invalid auth scheme")
            
            with engine.connect() as connection:
                is_blocklisted = connection.execute(
                    text("SELECT token from blacklisted_token WHERE token = :token"),
                    {
                        "token" : token
                    }
                ).fetchone()
                
            if is_blocklisted:
                return JSONResponse(status_code=401, content={"detail":"Invalid or Expired token"})
        
    except HTTPException as e:
        response = Response(
            content=e.detail,
            status_code=e.status_code,
            media_type="application/json",
            
        )
        return response
        
    except ValueError:
        raise HTTPException(status_code=401, detail="Invalid Authorization format")
    
    try:
        payload = decode_access_token(token)
        if not payload or "email" not in payload:
            return JSONResponse(status_code=401 , content={"detail":"Invalid token"})
        
        req.state.user = payload
        req.state.token = token
    except Exception:
        return JSONResponse(status_code=401, content={"detail":"Invalid or Expired token"})
        
    return await call_next(req)
