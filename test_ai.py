import urllib.request
import json

BASE_URL = "http://localhost:8000"

def post_json(url, data):
    req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'))
    req.add_header('Content-Type', 'application/json')
    try:
        with urllib.request.urlopen(req) as response:
            return json.loads(response.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        return json.loads(e.read().decode('utf-8'))
    except Exception as e:
        return {"error": str(e)}

def test_fake():
    print("\n" + "="*50)
    print("TESTING FAKE DETECTION")
    print("="*50)
    
    test_cases = [
        {"label": "Normal Health Complaint", "text": "The hospital is overcrowded and patients need better care."},
        {"label": "Spam/All Caps", "text": "CLICK HERE TO WIN FREE MONEY NOW!!! $$$ http://spam.com/gift-card"},
        {"label": "Excessive Special Chars", "text": "I need help ASAP!!!!!!!!!!!!!! RUDE STAFF!!!!!!!!!!!!!!!"},
        {"label": "Too Short", "text": "bad"}
    ]
    
    for tc in test_cases:
        data = post_json(f"{BASE_URL}/fake/detect", {"text": tc['text']})
        print(f"[{tc['label']}]")
        if "risk" in data:
            print(f"  Risk:  {data['risk'].upper()}")
            print(f"  Score: {data['score']}%")
        else:
            print(f"  Error: {data.get('error', data)}")

def test_duplicate():
    print("\n" + "="*50)
    print("TESTING DUPLICATE DETECTION")
    print("="*50)
    
    test_cases = [
        {"label": "Hospital Issue", "text": "The hospital is overcrowding patients are waiting outside."},
        {"label": "Road Issue", "text": "There is a massive pothole on the main street causing traffic jams."}
    ]
    
    for tc in test_cases:
        data = post_json(f"{BASE_URL}/duplicate/find", {"text": tc['text'], "top_k": 2})
        print(f"[{tc['label']}]")
        if data.get('similar'):
            for match in data['similar']:
                print(f"  Match: {match['text'][:60]}...")
                print(f"  Sim:   {match['similarity']}%")
        else:
             print("  No duplicates detected.")

if __name__ == "__main__":
    test_fake()
    test_duplicate()
