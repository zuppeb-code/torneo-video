const VOTE_ENDPOINT = "INSERISCI_QUI_L_URL_DEL_WEBAPP_GOOGLE";

async function loadMatch() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('match') || '1';
  const res = await fetch('matches.json');
  const matches = await res.json();
  const match = matches[id];
  if(!match) return alert("Match non trovato");

  document.getElementById('videoA').src = match.a;
  document.getElementById('videoB').src = match.b;
  window.currentMatch = { id, ...match };
}
loadMatch();

async function vote(choice) {
  const m = window.currentMatch;
  try {
    const res = await fetch(VOTE_ENDPOINT, {
      method: 'POST',
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ matchId: m.id, videoA: m.a, videoB: m.b, choice })
    });
    console.log(await res.text());
    document.getElementById('message').innerText = 'Grazie! Voto registrato ✅';
  } catch(e) {
    console.error(e);
    document.getElementById('message').innerText = 'Errore invio voto ❌';
  }
}
