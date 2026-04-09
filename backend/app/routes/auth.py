from fastapi import APIRouter,HTTPException,Request
from sqlalchemy import text

from app.schemas.project_schema import userSchema
from app.schemas.auth_schema import userLogin
from app.database import engine 
from app.services.auth_services import create_access_token,hash_password,verify_password

router = APIRouter()

@router.post("/register")
def register(user:userSchema):
    try:
        if not user.password or not user.email:
            raise HTTPException(status_code = 422 , detail = "All fields are required")
        
        with engine.begin() as connection:
            existing = connection.execute(
                text("SELECT email FROM users WHERE email = :email"),
                {"email":user.email}
            ).fetchone()
            
            if existing:
                raise HTTPException(status_code=401,detail="Invalid email or password..")
            
            connection.execute(
                text(""" INSERT INTO users (email,password_hash) VALUES (:email, :password_hash)"""),
                {"email":user.email,"password_hash":hash_password(user.password)}
            )
            user_id = connection.execute(
                text("SELECT id from users WHERE email = :email"),
                {"email":user.email}
            ).fetchone()[0]
            
            connection.execute(
                text(""" INSERT INTO user_roles (user_id,role_id) VALUES (:user_id,:role_id)"""),
                {"user_id":user_id,"role_id":2}
            )
            
            connection.commit()
            return{
                "User created successfully !"
            }
        
    except HTTPException as he:
        raise he
    except Exception as e:
        return{"error":str(e)}
        
@router.post("/login")
def login(user:userLogin):
    try:
        if not user.email or not user.password:
            raise HTTPException(status_code=401,detail="All fields are required")
        
        with engine.begin() as connection:
            result = connection.execute(
                text("SELECT * FROM users WHERE email = :email"),
                {"email":user.email}
            ).fetchone()
            
            if not result or not verify_password(user.password,result.password_hash):
                raise HTTPException(status_code=404, detail="Invalid email or password")
            
            token = create_access_token(
                data={"email":user.email}
            )
            connection.commit()
            
            return {
                "token":token,
                "detail":"Login successful.."
            }
    except HTTPException as he:
        raise he
    except Exception as e:
        return{
            "error":str(e)
        }
        
@router.post("/logout")
def logout(request : Request):
    try:
        token = request.state.token
        with engine.begin() as connection:
            connection.execute(
                text("""INSERT INTO blacklisted_token (token) VALUES(:token)"""),
                {"token":token}
            )
            
            return{
                "Logout successful !"
            }
    except HTTPException as he:
        raise he
    except Exception as e:
        return{
            "Error":str(e)
        }
            
            