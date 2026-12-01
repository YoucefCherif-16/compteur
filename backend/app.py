import socket
from flask import Flask, jsonify

app = Flask(__name__)
compteur = 0

def etat():
    return jsonify(valeur=compteur, backend=socket.gethostname())

@app.get("/api/compteur")
def lire():
    return etat()

@app.post("/api/compteur")
def incrementer():
    global compteur
    compteur += 1
    return etat()

@app.post("/api/compteur/raz")
def raz():
    global compteur
    compteur = 0
    return etat()

@app.get("/api/sante")
def sante():
    return jsonify(statut="ok")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
# test
