from pydantic import BaseModel, Field
from datetime import date

class userSchema(BaseModel):
    email : str | None = None
    password : str | None = None
    
class roleSchema(BaseModel):
    id : int | None = None
    user_email : str | None = None

class projectSchema(BaseModel):
    id : int | None = None
    name : str = Field(...,min_length=1)
    description : str = Field(...,min_length=1)
    created_by : str | None = None
    start_date : date 
    end_date : date 
    
    