from flask import Flask, render_template, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

modelo = joblib.load('modelo_altura.joblib')

@app.route('/')
def index():
    return render_template('index.html')

@app.route("/cll")
def cll():
    return render_template("cll.html")

@app.route('/prever', methods=['POST'])
def prever():
    altura_pai = float(request.form['altura_pai'])
    resultado = modelo.predict(np.array([[altura_pai]]))[0]
    return jsonify({"resultado": round(resultado, 2)})

if __name__ == '__main__':
    app.run(host='0.0.0.0')