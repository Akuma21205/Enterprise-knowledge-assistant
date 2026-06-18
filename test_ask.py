import urllib.request
import json
req = urllib.request.Request('http://127.0.0.1:8000/ask', data=b'{"question": "What is in the test document?"}', headers={'Content-Type': 'application/json'})
print(urllib.request.urlopen(req).read().decode('utf-8'))
