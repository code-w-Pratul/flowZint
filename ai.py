import requests
import json
import uuid

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "qwen3:8b"

ROUTES = {
    "Damaged Product": "Logistics",
    "Refund Request": "Finance",
    "Delivery Delay": "Logistics",
    "Missing Item": "Logistics",
    "Account Issue": "Support",
    "Payment Issue": "Finance",
    "Other": "Support"
}


def analyze_with_llm(text):

    prompt = f"""
You are a customer support ticket classifier.

Analyze the complaint and return ONLY valid JSON.

Allowed categories:
- Damaged Product
- Refund Request
- Delivery Delay
- Missing Item
- Account Issue
- Payment Issue
- Other

Allowed sentiments:
- Positive
- Neutral
- Negative

Allowed priorities:
- Low
- Medium
- High

Return ONLY:

{{
    "sentiment":"",
    "category":"",
    "priority":""
}}

Complaint:
{text}
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False,
            "format": "json"
        }
    )

    result = response.json()["response"]

    return json.loads(result)


def generate_response(text, category, priority):

    prompt = f"""
You are a professional customer support representative.

Customer Complaint:
{text}

Category:
{category}

Priority:
{priority}

Write a polite, professional, empathetic response.

Do not return JSON.
Return only the response text.
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False
        }
    )

    return response.json()["response"].strip()


def analyze_complaint(text):

    analysis = analyze_with_llm(text)

    category = analysis.get("category", "Other")

    department = ROUTES.get(
        category,
        "Support"
    )

    suggested_response = generate_response(
        text,
        category,
        analysis.get("priority", "Medium")
    )

    ticket = {
        "ticket_id": str(uuid.uuid4())[:8],
        "sentiment": analysis.get("sentiment", "Neutral"),
        "category": category,
        "priority": analysis.get("priority", "Medium"),
        "department": department,
        "status": "Open",
        "suggested_response": suggested_response
    }

    return ticket