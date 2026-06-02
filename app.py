from flask import Flask, request, jsonify
from ai import analyze_complaint
from database import init_db
from database import save_ticket
from database import get_tickets

init_db()

app = Flask(__name__)

@app.route('/')
def home():
    return "working server"

@app.route("/analyze", methods=["POST"])
def analyze():

    data = request.json

    result = analyze_complaint(
        data["message"]
    )

    save_ticket(
        result,
        data["message"]
    )

    return jsonify(result)

@app.route("/tickets")
def tickets():

    return jsonify(
        get_tickets()
    )

@app.route("/analytics")
def analytics():

    tickets = get_tickets()

    total = len(tickets)

    high = sum(
        1 for t in tickets
        if t[4] == "High"
    )

    return jsonify({
        "total_tickets": total,
        "high_priority": high
    })

if __name__ == "__main__":
    app.run('0.0.0.0',port=5005,debug=True)