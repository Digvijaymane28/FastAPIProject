from pydantic import BaseModel
 
class userLogin(BaseModel):
    email:str | None = None
    password:str | None = None