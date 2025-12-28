from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/process", methods=["POST"])
def process():
    data = request.get_json()  # Read JSON data from frontend
    name = data.get("name")
    roll = data.get("roll")
    return jsonify({
        "message": f"Hello {name}, your roll number is {roll}"
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
