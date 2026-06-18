from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    #db feild
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str
    POSTGRES_DB: str
    
    #openrouter feild
    OPENROUTER_API_KEY: str
    OPENROUTER_MODEL: str

    #qdrant feild
    QDRANT_HOST: str
    QDRANT_PORT: int    
    QDRANT_COLLECTION: str = "enterprise_docs"

    CHUNK_SIZE: int = 512
    CHUNK_OVERLAP: int = 100
    TOP_K_RETRIEVAL: int = 20
    TOP_K_RERANK: int = 5

    model_config = SettingsConfigDict(env_file=['.env', '../.env'])


settings = Settings()