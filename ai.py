import requests
import json
import uuid

from database import normalize_priority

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
Return a JSON object with:

sentiment
category
priority

Complaint:
{text}

Rules:

Account login problems -> Account Issue
Refund requests -> Refund Request
Damaged items -> Damaged Product
Missing items -> Missing Item
Late deliveries -> Delivery Delay
Payment failures -> Payment Issue

Priority:
High if customer cannot use product/service.
Medium for delays.
Low for informational requests.

Return JSON only.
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

    resolution_steps = generate_resolution_steps(
        text,
        category
    )

    ticket = {
        "ticket_id": str(uuid.uuid4())[:8],
        "sentiment": analysis.get("sentiment", "Neutral"),
        "category": category,
        "priority": normalize_priority(analysis.get("priority", "Medium")),
        "department": department,
        "status": "Open",
        "resolution_steps": resolution_steps["steps"],
        "suggested_response": suggested_response
    }

    return ticket

def generate_summary(text):

    prompt = f"""
You are an AI support assistant.

Summarize the customer complaint in exactly 2 short sentences.

Complaint:
{text}

Return only the summary.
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

def generate_resolution_steps(text, category):

    prompt = f"""
You are an experienced customer support manager.

Complaint:
{text}

Category:
{category}

Suggest exactly 3 resolution steps for the support agent.

Return ONLY valid JSON in this format:

{{
    "steps": [
        "",
        "",
        ""
    ]
}}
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