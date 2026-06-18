from typing import List, Dict, Any

class PromptBuilder:
    """
    Constructs grounded prompts using system instructions and retrieved context,
    as defined in Component 8 of the PRD.
    """
    
    @staticmethod
    def build_messages(question: str, context_chunks: List[Dict[str, Any]]) -> List[Dict[str, str]]:
        
        # 1. Format the retrieved context
        context_parts = []
        for i, chunk in enumerate(context_chunks):
            # Include basic citation metadata in the prompt so the LLM can cite it
            doc_id = chunk.get("document_id", "unknown")
            page = chunk.get("page_number", "unknown")
            text = chunk.get("text", "")
            context_parts.append(f"--- Chunk {i+1} [Doc: {doc_id}, Page: {page}] ---\n{text}\n")
            
        context_text = "\n".join(context_parts)

        # 2. Build the System Prompt
        system_prompt = (
            "You are an enterprise knowledge assistant. Your goal is to provide accurate, "
            "grounded, and citation-backed answers to user questions.\n\n"
            "CRITICAL INSTRUCTIONS:\n"
            "1. Use ONLY the provided context to answer the question.\n"
            "2. Do NOT fabricate or hallucinate information.\n"
            "3. If the answer cannot be found in the context, explicitly state: 'I do not have enough information to answer this based on the provided documents.'\n"
            "4. Wherever possible, mention the source document and page number in your response."
        )

        # 3. Build the User Prompt
        user_prompt = (
            f"Here is the retrieved context from our knowledge base:\n\n"
            f"<context>\n{context_text}\n</context>\n\n"
            f"User Question: {question}"
        )

        # 4. Return the message array formatted for OpenAI-compatible APIs
        return [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ]
