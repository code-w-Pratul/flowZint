import requests
import json
import uuid
from textblob import TextBlob

def get_sentiment(text):
    polarity = TextBlob(text).sentiment.polarity
    if polarity<-0.1:
        return "Negative"
    elif polarity>0.1:
        return "Positive"
    else:
        return "Neutral"

def analyze_complaint(text):

    prompt = f"""
    You are a customer support ticket classifier.

    Classify the complaint into ONE of these categories:

    - Damaged Product
    - Refund Request
    - Delivery Delay
    - Missing Item
    - Account Issue
    - Payment Issue
    - Other

    Return ONLY valid JSON.

    {{
        "sentiment":"",
        "category":"",
        "priority":"",
        "suggested_response":""
    }}

    Complaint:
    {text}
    """

    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "llama3.2",
            "prompt": prompt,
            "stream": False,
            "format": "json"
        }
    )

    result = json.loads(
        response.json()["response"]
    )

    routes = {
        "Damaged Product": "Logistics",
        "Refund Request": "Finance",
        "Delivery Delay": "Logistics",
        "Missing Item": "Logistics",
        "Account Issue": "Support",
        "Payment Issue": "Finance",
        "Other": "Support"
    }

    result["department"] = routes.get(
        result["category"],
        "Support"
    )

    sentiment = get_sentiment(text)

    result["sentiment"] = sentiment

    if sentiment == "Negative":
        result["priority"] = "High"
    elif sentiment == "Neutral":
        result["priority"] = "Medium"
    else:
        result["priority"] = "Low"


    result["ticket_id"] = str(uuid.uuid4())[:8]

    high_priority_words = [
        "damaged",
        "broken",
        "refund",
        "fraud",
        "urgent",
        "missing"
    ]

    if any(word in text.lower() for word in high_priority_words):
        result["priority"] = "High"

    return result