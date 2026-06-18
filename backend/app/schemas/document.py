from pydantic import BaseModel, ConfigDict
from datetime import datetime
from uuid import UUID

class DocumentResponse(BaseModel):
    id: UUID
    title: str
    filename: str
    file_type: str
    file_size: int
    status: str
    uploaded_at: datetime

    model_config = ConfigDict(from_attributes=True)