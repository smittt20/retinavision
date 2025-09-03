from flask import Flask, render_template, request
import os
from predict import predict

app = Flask(__name__)

UPLOAD_FOLDER = "static/uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

@app.route("/", methods=["GET", "POST"])
def index():
    if request.method == "POST":
        file = request.files["file"]
        if file:
            filepath = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)
            file.save(filepath)
            result = predict(filepath)
            return render_template("index.html", result=result, image=file.filename)
    return render_template("index.html")

if __name__ == "__main__":
    app.run(debug=True)
