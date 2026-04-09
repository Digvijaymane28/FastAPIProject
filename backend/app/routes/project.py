from fastapi import APIRouter,HTTPException,Request
from sqlalchemy import text

from app.database import engine
from app.schemas.project_schema import projectSchema

router = APIRouter()

@router.post("/create_project")
def create_project(project:projectSchema,request:Request):
    try:
        user_email = request.state.user["email"]
        print(user_email)
        if not project.name or not project.description or not project.start_date or not project.end_date:
            raise HTTPException(status_code=400,detail="All fields are required")
        with engine.begin() as connection:
            connection.execute(
                text("INSERT INTO projects (name,description,created_by,start_date,end_date) VALUES (:name,:description,:created_by,:start_date,:end_date)"),
                {"name":project.name,"description":project.description,"created_by":user_email,"start_date":project.start_date,"end_date":project.end_date}
            )
        return{
           "message" : "Project add successfully.."
        }
    except HTTPException as he:
        raise he
    except Exception as e:
        return {
            "error":e
        }
        
@router.get("/get_projects")
def get_projects(request:Request):
    try:
        user_email = request.state.user["email"]
        
        with engine.begin() as connection:
            role = connection.execute(
                text(
                     """SELECT r.role_name 
                        FROM users AS u
                        JOIN user_roles AS ur ON u.id = ur.user_id
                        JOIN roles as r ON ur.role_id = r.id
                        WHERE u.email = :email
                     """
                ),{"email":user_email}
            ).fetchone()[0]
        
            if role == "user":
                result = connection.execute(
                    text("SELECT * from projects WHERE created_by = :email"),
                    {"email":user_email}
                )
            else:
                result = connection.execute(
                    text("SELECT * from projects"),
                )
            connection.commit()
            projects = [dict(row._mapping) for row in result]
            return{
                "data":projects
            }
    except HTTPException as he:
        raise he
    except Exception as e:
        return{
            "error":str(e)
        }
        
@router.get("/search_projects")
def search_project(request:Request,q:str | None = None):
    try:
        user_email = request.state.user["email"]
        
        with engine.begin() as connection:
            role = connection.execute(
                text("""SELECT r.role_name 
                        FROM users u
                        JOIN user_roles ur ON u.id = ur.user_id
                        JOIN roles r ON  ur.role_id = r.id
                        WHERE u.email = :email """),
                {"email":user_email}
            ).fetchone()[0]
            
            
            if role == "admin":
                result = connection.execute(
                    text("SELECT * FROM projects WHERE name LIKE :project_name"),
                    {"project_name":f"{q}%"}
                ).fetchall()
            else:
                result = connection.execute(
                    text("""SELECT * from projects 
                        WHERE created_by = :email and name LIKE :project_name
                        """),
                    {"email":user_email,"project_name":f"{q}%"}
                ).fetchall()
                
            if not result:
                raise HTTPException(status_code=200, detail="Opps..! Project not found")
            
            projects = [dict(row._mapping) for row in result]
            
            return{
                "projects":projects,
                "created_by":user_email
            }

    except HTTPException as he:
        raise he
    except Exception as e:
        return{
            "error":str(e)
        }
        
        