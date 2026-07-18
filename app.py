from flask import Flask, request, jsonify, send_file
from ai import analyze_complaint
from ai import generate_summary
from ai import generate_resolution_steps
from database import init_db
from database import save_ticket
from database import get_tickets
from database import get_ticket
from database import update_ticket_status
from database import get_ticket_history
from database import search_tickets
from database import export_to_Excel
from database import normalize_priority, normalize_status
from flask_cors import CORS


init_db()

app = Flask(__name__)
CORS(app)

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
        if normalize_priority(t[4]) == "High"
    )

    open_tickets = sum(
        1 for t in tickets
        if normalize_status(t[6]) == "Open"
    )

    resolved_tickets = sum(
        1 for t in tickets
        if normalize_status(t[6]) == "Resolved"
    )

    finance_tickets = sum(
        1 for t in tickets
        if t[5]=="Finance"
    )

    support_tickets = sum(
        1 for t in tickets
        if t[5]=="Support"
    )

    logistics_tickets = sum(
        1 for t in tickets
        if t[5]=="Logistics"
    )

    return jsonify({
        "total_tickets": total,
        "high_priority": high,
        "open_tickets": open_tickets,
        "resolved_tickets": resolved_tickets,
        "finance_tickets": finance_tickets,
        "support_tickets": support_tickets,
        "logistics_tickets": logistics_tickets
    })

@app.route("/ticket/<id>/status" , methods=["PUT"])
def update_status(id):
    data = request.json

    status = data.get("status")

    if not status:
        return jsonify({
            "error": "status is required"
        }), 400

    update_ticket_status(
        id,
        status
    )

    return jsonify({
        "message": "Status updated successfully",
        "ticket_id": id,
        "new_status": status
    })

@app.route("/ticket/<id>")
def ticket_details(id):
    ticket = get_ticket(id)

    if ticket is None:
        return jsonify({
            "error": "Ticket not found"
        }), 404

    return jsonify({
        "ticket_id": ticket[0],
        "complaint": ticket[1],
        "sentiment": ticket[2],
        "category": ticket[3],
        "priority": ticket[4],
        "department": ticket[5],
        "status": ticket[6],
        "created_at": ticket[7],
        "suggested_response": ticket[8]
    })

@app.route("/ticket/<id>/history")
def ticket_history(id):
    return jsonify(get_ticket_history(id))

@app.route("/ticket/<id>/summary")
def ticket_summary(id):

    ticket = get_ticket(id)

    if ticket is None:
        return jsonify({
            "error": "Ticket not found"
        }), 404

    summary = generate_summary(
        ticket[1]   # complaint text
    )

    return jsonify({
        "ticket_id": id,
        "summary": summary
    })

@app.route("/ticket/<id>/resolution")
def ticket_resolution(id):

    ticket = get_ticket(id)

    if ticket is None:
        return jsonify({
            "error": "Ticket not found"
        }), 404

    steps = generate_resolution_steps(
        ticket[1],  # complaint
        ticket[3]   # category
    )

    return jsonify(steps)

@app.route("/search")
def search():

    query = request.args.get("q")

    if not query:
        return jsonify({
            "error": "Query parameter q is required"
        }), 400

    tickets = search_tickets(query)

    results = []

    for t in tickets:

        results.append({
            "ticket_id": t[0],
            "complaint": t[1],
            "category": t[3],
            "priority": t[4],
            "department": t[5],
            "status": t[6]
        })

    return jsonify(results)

@app.route("/export")
def export():

    filename = export_to_Excel()

    return send_file(
        filename,
        as_attachment=True
    )

if __name__ == "__main__":
    app.run('0.0.0.0',port=5005,debug=True)

