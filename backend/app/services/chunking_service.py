import tiktoken
from typing import List, Dict, Any
from app.config import settings

class ChunkingService:
    def __init__(self):
        # We must use a valid tiktoken encoding name, not our embedding model name
        self.tokenizer = tiktoken.get_encoding("cl100k_base")
        self.chunk_size = settings.CHUNK_SIZE
        self.chunk_overlap = settings.CHUNK_OVERLAP

    def _count_tokens(self, text: str) -> int:
        return len(self.tokenizer.encode(text))

    def chunk_document(self, parsed_pages: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        chunks = []
        chunk_index = 0

        for page_data in parsed_pages:
            page_number = page_data["page"]
            text = page_data["text"]

            if not text.strip():
                continue

            text_chunks = self._recursive_split(text)

            for chunk_text in text_chunks:
                chunks.append({
                    "page_number": page_number,
                    "chunk_index": chunk_index,
                    "text": chunk_text
                })
                chunk_index += 1

        return chunks

    def _recursive_split(self, text: str) -> List[str]:
        if self._count_tokens(text) <= self.chunk_size:
            return [text]

        separators = ["\n\n", "\n", ". ", " ", ""]
        
        for separator in separators:
            if separator == "" or separator in text:
                splits = text.split(separator) if separator else list(text)
                return self._merge_splits(splits, separator)
                
        return [text]

    def _merge_splits(self, splits: List[str], separator: str) -> List[str]:
        chunks = []
        current_chunk = []
        current_length = 0

        for split in splits:
            split_length = self._count_tokens(split)
            
            if current_length + split_length > self.chunk_size and current_chunk:
                joined_chunk = separator.join(current_chunk)
                chunks.append(joined_chunk)
                
                overlap_chunk = []
                overlap_length = 0
                for item in reversed(current_chunk):
                    if overlap_length + self._count_tokens(item) <= self.chunk_overlap:
                        overlap_chunk.insert(0, item)  # Must insert at 0 to maintain original order!
                        overlap_length += self._count_tokens(item)
                    else:
                        break
                
                current_chunk = overlap_chunk
                current_length = overlap_length

            current_chunk.append(split)
            current_length += split_length

        # THIS IS THE LAST TODO! It must be OUTSIDE the for loop.
        # After we finish looping through all splits, if there is anything left in current_chunk, save it!
        if current_chunk:
            chunks.append(separator.join(current_chunk))
        
        return chunks