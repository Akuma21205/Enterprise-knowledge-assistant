from backend.app.services.chunking_service import ChunkingService

long_text = ' '.join([f'This is sentence number {i}.' for i in range(1, 101)])
parsed_pages = [{'page': 1, 'text': long_text}]

service = ChunkingService()
service.chunk_size = 50 
service.chunk_overlap = 10

chunks = service.chunk_document(parsed_pages)

print(f'Total chunks created: {len(chunks)}')
for i, c in enumerate(chunks[:2]):
    print(f'\n--- Chunk {i} ---')
    print(f'Tokens: {service._count_tokens(c["text"])}')
    print(f'Text: {c["text"]}')
