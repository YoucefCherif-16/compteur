const valeur = document.getElementById("valeur");
const backend = document.getElementById("backend");
const erreur = document.getElementById("erreur");

async function appel(methode, url) {
  try {
    const r = await fetch(url, { method: methode });
    const d = await r.json();
    valeur.textContent = d.valeur;
    backend.textContent = d.backend;
    erreur.textContent = "";
  } catch (e) {
    erreur.textContent = "Erreur : back-end injoignable";
  }
}

document.getElementById("plus").onclick = () => appel("POST", "/api/compteur");
document.getElementById("raz").onclick = () => appel("POST", "/api/compteur/raz");

appel("GET", "/api/compteur");
setInterval(() => appel("GET", "/api/compteur"), 2000);
