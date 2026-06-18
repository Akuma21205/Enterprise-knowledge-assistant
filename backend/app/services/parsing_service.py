import io
from pypdf import PdfReader
import docx
from typing import List, Dict, Any
from bs4 import BeautifulSoup

class ParsingService:

    @staticmethod
    async def parse_document(file_bytes: bytes, filename: str) -> List[Dict[str, Any]]:
        
        file_extension = filename.split(".")[-1].lower()

        if file_extension == "pdf":
            return ParsingService._parse_pdf(file_bytes)
        elif file_extension in ["docx", "doc"]:
            return ParsingService._parse_docx(file_bytes)
        elif file_extension in ["txt", "md"]:
            return ParsingService._parse_text(file_bytes)
        elif file_extension in ["html", "htm"]:
            return ParsingService._parse_html(file_bytes)
        else:
            raise ValueError(f"Unsupported file type: {file_extension}")

    @staticmethod
    def _parse_pdf(file_bytes: bytes) -> List[Dict[str, Any]]:
        reader = PdfReader(io.BytesIO(file_bytes))
        pages = []
        for i, page in enumerate(reader.pages):
            text = page.extract_text()
            if text:
                pages.append({"page": i + 1, "text": text})
        return pages
        
    @staticmethod
    def _parse_docx(file_bytes: bytes) -> List[Dict[str, Any]]:
        document = docx.Document(io.BytesIO(file_bytes))
        text = "\n".join([para.text for para in document.paragraphs if para.text])
        return [{"page": 1, "text": text}]
    
    @staticmethod
    def _parse_text(file_bytes: bytes) -> List[Dict[str, Any]]:
        text = file_bytes.decode('utf-8', errors='ignore')
        return [{"page": 1, "text": text}]
    
    @staticmethod
    def _parse_html(file_bytes: bytes) -> List[Dict[str, Any]]:
        soup = BeautifulSoup(file_bytes, 'html.parser')
        text = soup.get_text(separator="\n", strip=True)
        return [{"page": 1, "text": text}]
