/* =====================================================================
   ENGLISH ACADEMY – juego de la profesora Miss Harvard
   Flujo: bienvenida → práctica 1 → práctica 2 → ¿seguro? → práctica 3
          → momento de la verdad (prueba original) → volver a empezar.
   Las prácticas rotan entre las 20 pruebas sin repetir hasta agotarlas.
   ===================================================================== */
(function () {
'use strict';

const APROBADO = 8.5;          // nota mínima sobre 10
const DURACION_MIN = 45;       // duración de cada prueba
const STORE = 'englishAcademy.v1';

const $ = id => document.getElementById(id);
const stage = $('stage'), imgA = $('imgA'), side = $('side'), dialog = $('dialog'),
      txt = $('txt'), choices = $('choices'), sheet = $('sheet');

const IMG = { normal: 'img/profe-normal.jpg', anota: 'img/profe-anota.jpg', enojada: 'img/profe-enojada.jpg', sonrie: 'img/profe-sonrie.jpg' };
let mood = 'normal';

/* ---------------- almacenamiento ---------------- */
function load() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
function save(st) { try { localStorage.setItem(STORE, JSON.stringify(st)); } catch (e) {} }
const state = Object.assign({ history: [], name: '', vueltas: 0, redesUso: {} }, load());

/* ---------------- sonido retro ---------------- */
let soundOn = true, actx = null;
function blip(freq, dur, type, vol) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type || 'square'; o.frequency.value = freq;
    g.gain.value = vol || 0.025;
    g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + (dur || 0.05));
    o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + (dur || 0.05));
  } catch (e) {}
}
function jingle(ok) {
  const notes = ok ? [523, 659, 784, 1047] : [392, 330, 262, 196];
  notes.forEach((n, i) => setTimeout(() => blip(n, 0.18, 'square', 0.04), i * 150));
}
$('snd').onclick = () => { soundOn = !soundOn; $('snd').textContent = soundOn ? '♪ ON' : '♪ OFF'; };

/* ---------------- profesora: expresiones y animación ---------------- */
function setMood(m) { mood = m; imgA.src = IMG[m]; stage.classList.remove('writing'); }
let writeTimer = null;
function writing(on) {
  if (on) { imgA.src = IMG.anota; stage.classList.add('writing'); }
  else { stage.classList.remove('writing'); imgA.src = IMG[mood]; }
}
// mientras habla (solo con expresión normal) de vez en cuando baja la mirada y anota
function startTalkAnim() {
  stopTalkAnim();
  writeTimer = setInterval(() => {
    if (mood !== 'normal') return;
    if (Math.random() < 0.45) { writing(true); setTimeout(() => writing(false), 700 + Math.random() * 700); }
  }, 1900);
}
function stopTalkAnim() { clearInterval(writeTimer); writeTimer = null; if (stage.classList.contains('writing')) writing(false); }
function shake() { stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); }

/* ---------------- panel lateral ---------------- */
function panel(html) {
  if (!html) { side.classList.remove('on'); return; }
  side.innerHTML = html; side.classList.add('on');
}

/* ---------------- diálogo con efecto máquina de escribir ---------------- */
let typing = null;
function typeText(text) {
  return new Promise(res => {
    if (typing) { clearInterval(typing); typing = null; }
    dialog.classList.remove('done');
    txt.textContent = '';
    let i = 0; const chars = [...text];
    const finish = () => { clearInterval(typing); typing = null; txt.textContent = text; dialog.classList.add('done'); stopTalkAnim(); res(); };
    startTalkAnim();
    typing = setInterval(() => {
      txt.textContent += chars[i];
      if (i % 2 === 0 && chars[i] !== ' ') blip(520 + Math.random() * 160, 0.03);
      if (++i >= chars.length) finish();
    }, 26);
    dialog._skip = () => { if (typing) finish(); };
  });
}
function waitClick() {
  return new Promise(res => {
    const go = () => { dialog.removeEventListener('click', go); document.removeEventListener('keydown', key); res(); };
    const key = e => { if ((e.key === 'Enter' || e.key === ' ') && !isTyping(e)) { e.preventDefault(); go(); } };
    dialog.addEventListener('click', go); document.addEventListener('keydown', key);
  });
}
const isTyping = e => /INPUT|TEXTAREA/.test((e.target || {}).tagName || '');
dialog.addEventListener('click', () => dialog._skip && dialog._skip());
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !isTyping(e) && typing) { e.preventDefault(); dialog._skip(); } });

// la profe dice algo y espera click
async function say(text, m) {
  if (m) setMood(m);
  choices.innerHTML = '';
  await typeText(text);
  await waitClick();
  blip(880, 0.05);
}
// la profe pregunta y espera una opción
async function ask(text, opts, m) {
  if (m) setMood(m);
  choices.innerHTML = '';
  await typeText(text);
  dialog.classList.remove('done');
  return new Promise(res => {
    opts.forEach((o, i) => {
      const b = document.createElement('button');
      b.className = 'btn' + (i ? ' alt' : ''); b.textContent = '▶ ' + o;
      b.onclick = () => { blip(880, 0.06); choices.innerHTML = ''; res(o); };
      choices.appendChild(b);
    });
    choices.querySelector('button').focus();
  });
}
async function askName() {
  setMood('normal');
  choices.innerHTML = '';
  await typeText('¡Hola! Antes de empezar... ¿cómo te llamás?');
  dialog.classList.remove('done');
  return new Promise(res => {
    choices.innerHTML = `<input class="name-in" id="nm" maxlength="24" placeholder="Tu nombre" value="${esc(state.name)}"><button class="btn" id="nmok">▶ LISTO</button>`;
    const nm = $('nm'); nm.focus(); nm.select();
    const ok = () => { const v = nm.value.trim(); if (!v) { nm.focus(); return; } blip(880, 0.06); choices.innerHTML = ''; res(v); };
    $('nmok').onclick = ok; nm.onkeydown = e => { if (e.key === 'Enter') ok(); };
  });
}
const wait = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad = n => String(n).padStart(2, '0');
const num = n => 'PRUEBA ' + pad(n);
const fmtNota = n => n.toFixed(1).replace('.', ',');

/* ---------------- rotación de pruebas (sin repetir) ---------------- */
function pickRound(n) {
  const last = {};
  state.history.forEach((id, i) => { last[id] = i; });
  const ids = PRUEBAS.map(p => p.n);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  ids.sort((a, b) => (last[a] ?? -1) - (last[b] ?? -1)); // primero las nunca usadas, luego las más viejas
  return ids.slice(0, n).map(id => PRUEBAS.find(p => p.n === id));
}
function markUsed(test) { if (test.n) { state.history.push(test.n); save(state); } }

/* ---------------- HOJA DE PRUEBA ---------------- */
let timerInt = null;
function renderExam(test, label) {
  const cz = Corrector.parseCloze(test.s2);
  let h = `<div class="exhead"><div><b>ENGLISH EXAM – 5TH YEAR</b><div>Student: <span style="font-family:'Comic Sans MS',cursive;color:#1d3b8f">${esc(state.name)}</span></div><div class="exnum">${test.n ? num(test.n) : 'PRUEBA ORIGINAL'} · ${esc(label)}</div></div>
    <div class="r">ENGLISH ACADEMY<br>PASSIVE VOICE</div></div>`;
  h += `<h3>1) Distinguish between <u>A</u>ctive and <u>P</u>assive voice.</h3><div class="hint">Escribí <b>A</b> o <b>P</b> en cada casillero.</div><div class="s1grid">`;
  test.s1.forEach((it, i) => { h += `<div class="s1row"><input class="w ap" maxlength="7" data-s="s1" data-i="${i}" autocomplete="off" aria-label="Oración ${i + 1}: A o P"> <span>${i + 1}. ${esc(it[0])}</span></div>`; });
  h += `</div><h3>2) Complete the text with the verbs in parenthesis in the correct tense in the active or passive voice.</h3><div class="cloze">`;
  cz.parts.forEach(p => {
    if (typeof p === 'number') h += `<input class="w" data-s="s2" data-i="${p}" autocomplete="off" spellcheck="false" aria-label="Espacio ${p + 1} (${cz.blanks[p].verb})"> <span class="vb">(${esc(cz.blanks[p].verb)})</span>`;
    else h += esc(p);
  });
  h += `</div><h3>3) Re-write the following sentences into passive voice.</h3>`;
  test.s3.forEach((r, i) => { h += `<div class="s3item"><div class="q">${i + 1}. ${esc(r[0])}</div><input class="w" data-s="s3" data-i="${i}" autocomplete="off" spellcheck="false" aria-label="Oración ${i + 1} en pasiva"></div>`; });
  h += `<h3>4) Use the notes below to write a description on ${esc(test.s4topic)} using passive voice.</h3><div class="hint">Escribí una oración por cada nota.</div>`;
  test.s4.forEach((r, i) => { h += `<div class="s4item"><div class="q"><b>${esc(r[0])}</b> – ${esc(r[1])}</div><input class="w" data-s="s4" data-i="${i}" autocomplete="off" spellcheck="false" aria-label="Nota ${r[0]}"></div>`; });
  h += `<div class="submit"><button class="btn" id="entregar">▶ ENTREGAR PRUEBA</button></div>`;
  sheet.innerHTML = h; sheet.classList.add('on');
  // Enter pasa al siguiente casillero
  const inputs = [...sheet.querySelectorAll('input.w')];
  inputs.forEach((inp, k) => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); (inputs[k + 1] || $('entregar')).focus(); } }));
}
function collect(test) {
  const a = { s1: [], s2: [], s3: [], s4: [] };
  sheet.querySelectorAll('input.w').forEach(inp => { a[inp.dataset.s][+inp.dataset.i] = inp.value; });
  return a;
}
function examPanel(test, label, secs) {
  const left = DURACION_MIN * 60 - secs;
  const t = left >= 0 ? `${pad(Math.floor(left / 60))}:${pad(left % 60)}` : '¡TIEMPO!';
  panel(`<div class="k">${test.n ? num(test.n) : 'PRUEBA ORIGINAL'}</div><div class="t">${esc(label)}</div><div class="big" style="font-size:3.2cqw">${t}</div><div class="k" style="font-size:1cqw">TIEMPO RESTANTE</div>`);
}

async function takeExam(test, label) {
  markUsed(test);
  renderExam(test, label);
  setMood('normal');
  let secs = 0; examPanel(test, label, 0);
  clearInterval(timerInt);
  timerInt = setInterval(() => { secs++; examPanel(test, label, secs); if (secs === DURACION_MIN * 60) blip(330, 0.4, 'square', 0.05); }, 1000);
  choices.innerHTML = '';
  typeText(test.n ? `Acá tenés la ${num(test.n)}. Tenés ${DURACION_MIN} minutos. Escribí tus respuestas y cuando termines, entregá.` : 'Este es el examen original. Leé con calma, mirá el "reloj" de cada oración y no dejes nada en blanco.');
  setTimeout(() => sheet.scrollIntoView({ behavior: 'smooth', block: 'start' }), 900);
  // durante la prueba, la profe anota de vez en cuando
  const anim = setInterval(() => { if (!typing && Math.random() < 0.5) { writing(true); setTimeout(() => writing(false), 1200); } }, 5000);

  let answers;
  while (true) {
    await new Promise(res => { $('entregar').onclick = res; });
    answers = collect(test);
    const blanks = [...answers.s1, ...answers.s2, ...answers.s3, ...answers.s4].filter(v => !String(v || '').trim()).length;
    if (!blanks) break;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const r = await ask(`Tenés ${blanks} ${blanks === 1 ? 'punto' : 'puntos'} en blanco. ¿Entregás igual?`, ['Seguir completando', 'Entregar igual'], 'normal');
    if (r === 'Entregar igual') break;
    typeText('Bien, seguí. Recordá: un punto en blanco nunca suma.');
    sheet.scrollIntoView({ behavior: 'smooth' });
  }
  clearInterval(timerInt); clearInterval(anim);
  sheet.querySelectorAll('input').forEach(i => i.disabled = true);
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // corrigiendo...
  choices.innerHTML = '';
  panel(`<div class="k">CORRIGIENDO</div><div class="big" style="font-size:3cqw">✎ ✎ ✎</div>`);
  writing(true);
  await typeText('Mmm... a ver, a ver... dejame corregir...');
  writing(true);
  for (let i = 0; i < 6; i++) { blip(300 + i * 40, 0.04, 'triangle', 0.03); await wait(320); }
  writing(false);

  const g = Corrector.gradeTest(test, answers);
  const ok = g.aprobado;
  setMood(ok ? 'sonrie' : 'enojada');
  if (!ok) shake();
  jingle(ok);
  panel(`<div class="k">${test.n ? num(test.n) : 'PRUEBA ORIGINAL'}</div><div class="big ${ok ? 'ok' : 'bad'}">${fmtNota(g.nota)}</div><div class="t">sobre 10 · ${g.pts}/${g.max} puntos</div><div class="stamp ${ok ? 'ok' : 'bad'}">${ok ? 'APROBADO' : 'DESAPROBADO'}</div>`);
  renderCorrection(test, g, label);
  const peor = topCats(g)[0];
  let msg;
  if (g.nota === 10) msg = `¡${fmtNota(g.nota)}! ¡Perfecto, ${state.name}! No tengo nada para corregirte.`;
  else if (ok) msg = `Sacaste ${fmtNota(g.nota)}. ¡Aprobado! Muy bien, ${state.name}. Igual mirá la corrección de abajo: hay detalles para pulir.`;
  else msg = `Sacaste ${fmtNota(g.nota)}. Desaprobado: necesitás ${fmtNota(APROBADO)} o más. ${peor ? 'Tu error más repetido: ' + Corrector.CATEGORIAS[peor][0].toLowerCase() + '.' : ''} Leé la corrección punto por punto.`;
  await typeText(msg);
  choices.innerHTML = `<button class="btn" id="vercor">▼ VER CORRECCIÓN</button>`;
  $('vercor').onclick = () => sheet.scrollIntoView({ behavior: 'smooth' });
  await new Promise(res => { $('seguir').onclick = res; });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  sheet.classList.remove('on');
  return g;
}
function topCats(g) { return Object.entries(g.cats).sort((a, b) => b[1] - a[1]).map(x => x[0]); }

/* ---------------- HOJA DE CORRECCIÓN ---------------- */
function renderCorrection(test, g, label) {
  const ok = g.aprobado;
  let h = `<div class="exhead"><div><b>CORRECCIÓN – ${test.n ? num(test.n) : 'PRUEBA ORIGINAL'}</b><div>Student: ${esc(state.name)} · ${esc(label)}</div></div><div class="r">Miss Harvard</div></div>`;
  h += `<div class="res"><div class="notaBox ${ok ? 'ok' : ''}">${fmtNota(g.nota)}/10</div><div class="info"><div class="st" style="color:${ok ? 'var(--green)' : 'var(--red)'}">${ok ? 'APROBADO' : 'DESAPROBADO'} <span style="color:#555">(se aprueba con ${fmtNota(APROBADO)})</span></div>`;
  h += `<div class="secsum">${g.sections.map((s, i) => `Punto ${i + 1}: <b>${s.pts}/${s.max}</b>`).join(' · ')}</div></div></div>`;
  g.sections.forEach((s, si) => {
    h += `<h3>${esc(s.title)} <span style="color:#555">— ${s.pts}/${s.max}</span></h3>`;
    s.items.forEach((it, i) => {
      const cls = it.ok ? 'good' : (it.pts > 0 ? 'half' : 'bad');
      const mk = it.ok ? '<span class="mk g">✓ BIEN</span>' : (it.pts > 0 ? `<span class="mk m">½ (${it.pts}/${it.max})</span>` : '<span class="mk b">✗</span>');
      const lbl = si === 1 ? `Espacio ${i + 1}` : si === 3 ? `Nota ${i + 1}` : `Ítem ${i + 1}`;
      h += `<div class="citem ${cls}"><div class="h">${lbl}: <span style="font-weight:normal">${esc(it.prompt)}</span> ${mk}</div>`;
      if (it.ok) {
        h += `<div class="line">Pusiste: <span class="yours">${esc(it.user)}</span></div><details><summary>¿Por qué está bien?</summary><div class="why">${it.expl}</div></details>`;
      } else {
        h += `<div class="line">Qué pusiste: <span class="yours x">${esc(it.user) || '(en blanco)'}</span> ❌</div>`;
        h += `<div class="line">Respuesta correcta: <span class="fix">${esc(it.correct)}</span> ✅</div>`;
        h += `<div class="line why"><b>Explicación:</b><ul>${it.errs.map(e => `<li>${e.msg}</li>`).join('')}<li>${it.expl}</li></ul></div>`;
      }
      h += `</div>`;
    });
  });
  const cats = topCats(g).filter(c => Corrector.CATEGORIAS[c]);
  if (cats.length) {
    h += `<div class="box"><h4>★ TUS PUNTOS A REFORZAR</h4><ul>${cats.slice(0, 5).map(c => `<li><b>${Corrector.CATEGORIAS[c][0]}</b> (${g.cats[c]} ${g.cats[c] === 1 ? 'vez' : 'veces'}): ${Corrector.CATEGORIAS[c][1]}</li>`).join('')}</ul></div>`;
  }
  h += `<div class="box"><h4>💡 REGLA DE ORO: MIRÁ EL "RELOJ" DE LA ORACIÓN</h4><table class="clock">
    <tr><td><b>every day / nowadays / always</b></td><td>→ <b>am / is / are</b> + participio</td></tr>
    <tr><td><b>un año o siglo pasado (1522, 1895…)</b></td><td>→ <b>was</b> (1 cosa) / <b>were</b> (muchas) + participio</td></tr>
    <tr><td><b>since / yet / this year / already</b></td><td>→ <b>has been</b> (1 cosa) / <b>have been</b> (muchas) + participio</td></tr>
    <tr><td><b>next year / tomorrow / in the future</b></td><td>→ <b>will be</b> + participio</td></tr></table></div>`;
  h += `<div class="submit"><button class="btn" id="seguir">▶ CONTINUAR</button></div>`;
  sheet.innerHTML = h; sheet.classList.add('on');
}

/* =====================================================================
   NUEVA TEMÁTICA: VOCABULARIO Y VERBOS DE REDES SOCIALES (ver redes.js)
   3 pruebas cortas de 20 preguntas → promedio 9 o más → prueba final
   → con 9,5 o más en la final se gana el juego.
   ===================================================================== */
const R_PREGUNTAS = 20;
const R_PASE_FINAL = 9;      // promedio mínimo de las 3 pruebas cortas
const R_GANA = 9.5;          // nota mínima en la prueba final para ganar
const R_MIN = 15;            // minutos por prueba corta
const R_PRUEBAS = [
  { cat: 'vocab', nombre: 'PRUEBA 1 · VOCABULARIO' },
  { cat: 'conect', nombre: 'PRUEBA 2 · CONECTORES Y EXPRESIONES' },
  { cat: 'verbos', nombre: 'PRUEBA 3 · VERBOS' },
];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const normR = s => String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"]/g, ' ').replace(/\s+/g, ' ').trim();

// elige n preguntas de un bloque: primero las nunca usadas, luego las más viejas
function pickQ(cat, n, excluir) {
  const uso = state.redesUso || (state.redesUso = {});
  const pool = shuffle(REDES[cat].items.filter(it => !excluir.has(it.id)));
  pool.sort((a, b) => (uso[a.id] || 0) - (uso[b.id] || 0));
  return pool.slice(0, n);
}
function usarQ(qs) { const t = Date.now(); qs.forEach(it => { state.redesUso[it.id] = t; }); save(state); }

function renderQuiz(qs, nombre, label) {
  let h = `<div class="exhead"><div><b>ENGLISH TEST – SOCIAL MEDIA</b><div>Student: <span style="font-family:'Comic Sans MS',cursive;color:#1d3b8f">${esc(state.name)}</span></div><div class="exnum">${esc(nombre)} · ${esc(label)}</div></div>
    <div class="r">ENGLISH ACADEMY<br>TALKING ABOUT SOCIAL MEDIA</div></div>`;
  h += `<div class="hint">Elegí la opción correcta o escribí la respuesta. Cada pregunta vale 0,5 punto.</div>`;
  qs.forEach((it, i) => {
    h += `<div class="rq"><div class="q">${i + 1}. ${esc(it.q)}${it.w ? '<span class="tag">ESCRIBÍ</span>' : ''}</div>`;
    if (it.w) h += `<input class="w" data-i="${i}" autocomplete="off" spellcheck="false" aria-label="Respuesta ${i + 1}">`;
    else h += `<div class="opts">${it._ops.map(o => `<label class="op"><input type="radio" name="r${i}" value="${esc(o)}" data-i="${i}"> <span>${esc(o)}</span></label>`).join('')}</div>`;
    h += `</div>`;
  });
  h += `<div class="submit"><button class="btn" id="entregar">▶ ENTREGAR PRUEBA</button></div>`;
  sheet.innerHTML = h; sheet.classList.add('on');
  const inputs = [...sheet.querySelectorAll('input.w')];
  inputs.forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('entregar').focus(); } }));
}
function collectQuiz(qs) {
  return qs.map((it, i) => {
    if (it.w) return sheet.querySelector(`input.w[data-i="${i}"]`).value;
    const r = sheet.querySelector(`input[name="r${i}"]:checked`); return r ? r.value : '';
  });
}
function gradeQuiz(qs, ans) {
  const items = qs.map((it, i) => {
    const user = String(ans[i] || '').trim();
    const correct = it.w ? it.w[0] : it.o[0];
    const ok = it.w ? it.w.some(w => normR(w) === normR(user)) : user === it.o[0];
    return { it, user, correct, ok };
  });
  const bien = items.filter(x => x.ok).length;
  return { items, bien, nota: Math.round(bien / qs.length * 100) / 10 };
}
function quizPanel(nombre, label, secs) {
  const left = R_MIN * 60 - secs;
  const t = left >= 0 ? `${pad(Math.floor(left / 60))}:${pad(left % 60)}` : '¡TIEMPO!';
  panel(`<div class="k">${esc(nombre)}</div><div class="t">${esc(label)}</div><div class="big" style="font-size:3.2cqw">${t}</div><div class="k" style="font-size:1cqw">TIEMPO RESTANTE</div>`);
}

async function takeQuiz(qs, nombre, label, minNota) {
  usarQ(qs);
  qs.forEach(it => { if (!it.w) it._ops = shuffle(it.o); });
  renderQuiz(qs, nombre, label);
  setMood('normal');
  let secs = 0; quizPanel(nombre, label, 0);
  clearInterval(timerInt);
  timerInt = setInterval(() => { secs++; quizPanel(nombre, label, secs); if (secs === R_MIN * 60) blip(330, 0.4, 'square', 0.05); }, 1000);
  choices.innerHTML = '';
  typeText(`${nombre}: ${qs.length} preguntas, ${R_MIN} minutos. Leé con atención y, cuando termines, entregá.`);
  setTimeout(() => sheet.scrollIntoView({ behavior: 'smooth', block: 'start' }), 900);
  const anim = setInterval(() => { if (!typing && Math.random() < 0.5) { writing(true); setTimeout(() => writing(false), 1200); } }, 5000);

  let ans;
  while (true) {
    await new Promise(res => { $('entregar').onclick = res; });
    ans = collectQuiz(qs);
    const blanks = ans.filter(v => !String(v || '').trim()).length;
    if (!blanks) break;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const r = await ask(`Tenés ${blanks} ${blanks === 1 ? 'pregunta' : 'preguntas'} sin responder. ¿Entregás igual?`, ['Seguir completando', 'Entregar igual'], 'normal');
    if (r === 'Entregar igual') break;
    typeText('Bien, seguí. Una pregunta en blanco nunca suma.');
    sheet.scrollIntoView({ behavior: 'smooth' });
  }
  clearInterval(timerInt); clearInterval(anim);
  sheet.querySelectorAll('input').forEach(i => i.disabled = true);
  window.scrollTo({ top: 0, behavior: 'smooth' });

  choices.innerHTML = '';
  panel(`<div class="k">CORRIGIENDO</div><div class="big" style="font-size:3cqw">✎ ✎ ✎</div>`);
  writing(true);
  await typeText('Mmm... a ver, a ver... dejame corregir...');
  writing(true);
  for (let i = 0; i < 6; i++) { blip(300 + i * 40, 0.04, 'triangle', 0.03); await wait(320); }
  writing(false);

  const g = gradeQuiz(qs, ans);
  const ok = g.nota >= minNota;
  setMood(ok ? 'sonrie' : 'enojada');
  if (!ok) shake();
  jingle(ok);
  panel(`<div class="k">${esc(nombre)}</div><div class="big ${ok ? 'ok' : 'bad'}">${fmtNota(g.nota)}</div><div class="t">sobre 10 · ${g.bien}/${qs.length} bien</div><div class="stamp ${ok ? 'ok' : 'bad'}">${ok ? 'MUY BIEN' : 'A REPASAR'}</div>`);
  renderQuizCorrection(qs, g, nombre, label, minNota);
  let msg;
  if (g.nota === 10) msg = `¡${fmtNota(g.nota)}! ¡Perfecto, ${state.name}! No tengo nada para corregirte.`;
  else if (ok) msg = `Sacaste ${fmtNota(g.nota)}. ¡Muy bien, ${state.name}! Igual mirá abajo las ${qs.length - g.bien} que te equivocaste.`;
  else msg = `Sacaste ${fmtNota(g.nota)}. Acá necesito ${fmtNota(minNota)} o más. Mirá la corrección: te explico cada error.`;
  await typeText(msg);
  choices.innerHTML = `<button class="btn" id="vercor">▼ VER CORRECCIÓN</button>`;
  $('vercor').onclick = () => sheet.scrollIntoView({ behavior: 'smooth' });
  await new Promise(res => { $('seguir').onclick = res; });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  sheet.classList.remove('on');
  return g;
}

function renderQuizCorrection(qs, g, nombre, label, minNota) {
  const ok = g.nota >= minNota;
  let h = `<div class="exhead"><div><b>CORRECCIÓN – ${esc(nombre)}</b><div>Student: ${esc(state.name)} · ${esc(label)}</div></div><div class="r">Miss Harvard</div></div>`;
  h += `<div class="res"><div class="notaBox ${ok ? 'ok' : ''}">${fmtNota(g.nota)}/10</div><div class="info"><div class="st" style="color:${ok ? 'var(--green)' : 'var(--red)'}">${g.bien} de ${qs.length} bien <span style="color:#555">(acá se necesita ${fmtNota(minNota)})</span></div>`;
  h += `<div class="secsum">Primero van los errores, después las que hiciste bien.</div></div></div>`;
  const orden = g.items.map((x, i) => ({ ...x, n: i + 1 })).sort((a, b) => a.ok - b.ok);
  orden.forEach(x => {
    h += `<div class="citem ${x.ok ? 'good' : 'bad'}"><div class="h">${x.n}. <span style="font-weight:normal">${esc(x.it.q)}</span> ${x.ok ? '<span class="mk g">✓ BIEN</span>' : '<span class="mk b">✗</span>'}</div>`;
    if (x.ok) h += `<div class="line">Pusiste: <span class="yours">${esc(x.user)}</span></div><details><summary>¿Por qué está bien?</summary><div class="why">${x.it.e}</div></details>`;
    else h += `<div class="line">Qué pusiste: <span class="yours x">${esc(x.user) || '(en blanco)'}</span> ❌</div><div class="line">Respuesta correcta: <span class="fix">${esc(x.correct)}</span> ✅</div><div class="line why"><b>Explicación:</b> ${x.it.e}</div>`;
    h += `</div>`;
  });
  h += `<div class="box"><h4>💡 PARA RECORDAR</h4><ul>
    <li><b>because</b> + oración · <b>because of</b> + sustantivo ("because of the noise").</li>
    <li><b>before / after / instead of</b> + verbo con <b>-ing</b> ("before posting").</li>
    <li><b>so</b> da la consecuencia; <b>because</b> da la causa.</li>
    <li><b>make / help</b> + persona + verbo base, sin <i>to</i> ("it helps me relax").</li>
    <li><b>avoid, keep, enjoy, stop</b> + -ing · <b>want, need, decide, forget</b> + to + verbo.</li></ul></div>`;
  h += `<div class="submit"><button class="btn" id="seguir">▶ CONTINUAR</button></div>`;
  sheet.innerHTML = h; sheet.classList.add('on');
}

async function cursoRedes() {
  $('logo').textContent = '★ ENGLISH ACADEMY · SOCIAL MEDIA';
  panel(`<div class="k">NUEVA PRUEBA</div><div class="t">Social media: vocabulary & verbs</div><div class="row"><span class="chip">feed</span><span class="chip">boundary</span><span class="chip">to scroll</span></div>`);
  await say('¡Genial! Esta prueba se basa en la mini clase "Talking About Social Media and Your Life": la charla de Sophia y Jake sobre las redes sociales.', 'sonrie');
  await say(`Las reglas: te tomo 3 pruebas cortas de ${R_PREGUNTAS} preguntas. Una de vocabulario, una de conectores y expresiones, y una de verbos.`, 'normal');
  await say(`Solo si el promedio de las tres te da ${fmtNota(R_PASE_FINAL)} o más, pasás a la prueba final. Y en la final, con ${fmtNota(R_GANA)} o más... ¡ganás el juego!`, 'normal');

  while (true) {
    state.vueltas++; save(state);
    const usadas = new Set();
    const notas = [];
    for (let k = 0; k < R_PRUEBAS.length; k++) {
      const P = R_PRUEBAS[k];
      const qs = pickQ(P.cat, R_PREGUNTAS, usadas); qs.forEach(q => usadas.add(q.id));
      notas.push((await takeQuiz(qs, P.nombre, `Prueba corta ${k + 1} de 3`, R_PASE_FINAL)).nota);
      if (k < R_PRUEBAS.length - 1) {
        const prom = notas.reduce((a, b) => a + b, 0) / notas.length;
        await say(`Vas con un promedio de ${fmtNota(prom)}. ${prom >= R_PASE_FINAL ? '¡Seguí así!' : `Recordá que para el final necesitás ${fmtNota(R_PASE_FINAL)} de promedio.`} Vamos con la siguiente.`, prom >= R_PASE_FINAL ? 'sonrie' : 'normal');
      }
    }
    const prom = Math.round(notas.reduce((a, b) => a + b, 0) / notas.length * 100) / 100;
    const chips = notas.map((n, i) => `<span class="chip">P${i + 1}: ${fmtNota(n)}</span>`).join('');
    let fin = null;
    if (prom < R_PASE_FINAL) {
      panel(`<div class="k">PROMEDIO</div><div class="row">${chips}</div><div class="big bad" style="font-size:3.4cqw">${prom.toFixed(2).replace('.', ',')}</div><div class="stamp bad">SIN FINAL</div>`);
      shake(); jingle(false);
      await say(`Tu promedio es ${prom.toFixed(2).replace('.', ',')}. Para la prueba final necesitás ${fmtNota(R_PASE_FINAL)} o más. Repasá las correcciones y volvé a intentarlo.`, 'enojada');
    } else {
      panel(`<div class="k">PROMEDIO</div><div class="row">${chips}</div><div class="big ok" style="font-size:3.4cqw">${prom.toFixed(2).replace('.', ',')}</div><div class="stamp ok">¡A LA FINAL!</div>`);
      jingle(true);
      await say(`¡Promedio ${prom.toFixed(2).replace('.', ',')}! Te ganaste el pase a la prueba final.`, 'sonrie');
      await say(`La final mezcla todo: vocabulario, conectores, verbos y preguntas sobre el video. Son ${R_PREGUNTAS} preguntas nuevas y necesitás ${fmtNota(R_GANA)} para ganar. ¡Concentración!`, 'normal');
      const qs = shuffle([...pickQ('vocab', 5, usadas), ...pickQ('conect', 5, usadas), ...pickQ('verbos', 5, usadas), ...pickQ('video', 5, usadas)]);
      fin = await takeQuiz(qs, 'PRUEBA FINAL', 'Para ganar el juego', R_GANA);
      if (fin.nota >= R_GANA) {
        panel(`<div class="k">★ ★ ★ ★ ★</div><div class="big ok" style="font-size:3.6cqw">¡GANASTE!</div><div class="t">Final: ${fmtNota(fin.nota)} · Promedio: ${prom.toFixed(2).replace('.', ',')}</div><div class="stamp ok">CAMPEÓN DE LAS REDES</div>`);
        jingle(true); setTimeout(() => jingle(true), 800);
        await say(`¡${state.name}, sacaste ${fmtNota(fin.nota)} en la final! ¡GANASTE EL JUEGO! Sabés hablar de redes sociales en inglés como un experto. Estoy muy orgullosa.`, 'sonrie');
      } else {
        panel(`<div class="k">PRUEBA FINAL</div><div class="big bad">${fmtNota(fin.nota)}</div><div class="t">Necesitabas ${fmtNota(R_GANA)}</div><div class="stamp bad">CASI...</div>`);
        await say(`Sacaste ${fmtNota(fin.nota)} en la final. ¡Estuviste cerca! Para ganar el juego necesitás ${fmtNota(R_GANA)}. Repasá la corrección y probá otra vez.`, 'enojada');
      }
    }
    const gano = fin && fin.nota >= R_GANA;
    const otra = await ask(gano ? '¿Querés jugar de nuevo con preguntas nuevas?' : '¿Volvemos a intentarlo con 3 pruebas nuevas?', ['¡Sí, otra vez!', 'Por hoy, no'], gano ? 'sonrie' : 'normal');
    if (otra !== 'Por hoy, no') { await say('¡Muy bien! Te preparo pruebas con preguntas que todavía no hiciste.', 'sonrie'); continue; }
    await say(`¡Buen trabajo hoy, ${state.name}! Cuando quieras, volvés y seguimos practicando.`, 'sonrie');
    choices.innerHTML = `<button class="btn" id="again">▶ VOLVER A EMPEZAR</button>`;
    await new Promise(res => { $('again').onclick = res; });
  }
}

/* ---------------- FLUJO PRINCIPAL ---------------- */
const OP_PASIVA = 'Voz pasiva (la prueba de siempre)';
const OP_REDES = 'Nueva prueba sobre vocabulario y verbos de redes sociales';
let running = false;
async function main() {
  if (running) return; running = true;
  sheet.classList.remove('on'); panel(null);
  setMood('normal');
  panel(`<div class="k">ENGLISH CLASS</div><div class="t">¿Qué estudiamos hoy?</div><div class="row"><span class="chip">Passive voice</span><span class="chip">Social media</span></div>`);
  if (!state.name) { state.name = await askName(); save(state); }

  await say(`¡Bienvenido a mi clase, ${state.name}! Hoy tenés dos temáticas para cursar.`, 'sonrie');
  const tema = await ask('¿Cuál elegís? La de siempre, voz pasiva, o la nueva prueba sobre vocabulario y verbos de redes sociales.', [OP_PASIVA, OP_REDES], 'normal');
  if (tema === OP_REDES) return cursoRedes();
  await cursoPasiva();
}

async function cursoPasiva() {
  $('logo').textContent = '★ ENGLISH ACADEMY · PASSIVE VOICE';
  panel(`<div class="k">ENGLISH CLASS</div><div class="t">Passive Voice</div><div class="k" style="color:#fff">TO BE + PARTICIPLE</div><div class="row"><span class="chip">is made</span><span class="chip">was invented</span></div>`);
  await say('¡Voz pasiva! Vamos a practicar.', 'sonrie');
  while (true) {
    const r = await ask('¿Te tomo prueba?', ['¡Sí!', 'No'], 'normal');
    if (r !== 'No') break;
    shake();
    await say('Mmm... a esta clase venimos a practicar. Te lo pregunto otra vez:', 'enojada');
  }

  while (true) { // cada vuelta = 3 prácticas + examen final
    state.vueltas++; save(state);
    const ronda = pickRound(3);
    const notas = [];
    notas.push(await takeExam(ronda[0], 'Práctica 1 de 3'));
    await say('Vamos con otra de práctica.', 'normal');
    notas.push(await takeExam(ronda[1], 'Práctica 2 de 3'));

    const seg = await ask('¿Ya te sentís seguro? ¿O preferís hacer una tercera prueba?', ['Me siento seguro', 'No, prefiero hacer una práctica más'], 'normal');
    if (seg === 'Me siento seguro') {
      await say('A seguro se lo llevaron preso. Así que te recomiendo que hagas una prueba de práctica más.', 'enojada');
    } else {
      await say('¡Esa es la actitud! Practicar nunca está de más.', 'sonrie');
    }
    notas.push(await takeExam(ronda[2], 'Práctica 3 de 3'));

    await say('Ahora sí, llegó el momento de la verdad.', 'normal');
    await say('Te voy a tomar la prueba original: la misma que se tomó en clase. Coca Cola, hamburguesas, hot dogs y pizza. ¡Concentración!', 'normal');
    const fin = await takeExam(PRUEBA_ORIGINAL, 'Momento de la verdad');

    const resumen = [...notas.map((n, i) => `<span class="chip">P${i + 1}: ${fmtNota(n.nota)}</span>`), `<span class="chip" style="color:${fin.aprobado ? '#7be07f' : '#ff6b5e'}">FINAL: ${fmtNota(fin.nota)}</span>`].join('');
    panel(`<div class="k">RESUMEN DE HOY</div><div class="row">${resumen}</div><div class="stamp ${fin.aprobado ? 'ok' : 'bad'}">${fin.aprobado ? 'APROBADO' : 'A SEGUIR PRACTICANDO'}</div>`);
    if (fin.aprobado) {
      jingle(true);
      await say(`¡${state.name}, aprobaste la prueba original con ${fmtNota(fin.nota)}! Estoy muy orgullosa. Así se estudia.`, 'sonrie');
    } else {
      const mejora = fin.nota > notas[0].nota ? `Igual subiste de ${fmtNota(notas[0].nota)} a ${fmtNota(fin.nota)}. ` : '';
      await say(`Todavía no llegaste al ${fmtNota(APROBADO)}: sacaste ${fmtNota(fin.nota)}. ${mejora}Con más práctica lo vas a lograr.`, 'enojada');
    }
    const otra = await ask('¿Querés volver a empezar con pruebas nuevas?', ['¡Sí, volvamos a empezar!', 'Por hoy, no'], fin.aprobado ? 'sonrie' : 'normal');
    if (otra !== 'Por hoy, no') { await say('¡Muy bien! Te preparo tres pruebas nuevas, que todavía no hiciste.', 'sonrie'); continue; }
    await say(`¡Buen trabajo hoy, ${state.name}! Cuando quieras, volvés y seguimos practicando.`, 'sonrie');
    choices.innerHTML = `<button class="btn" id="again">▶ VOLVER A EMPEZAR</button>`;
    await new Promise(res => { $('again').onclick = res; });
  }
}

$('reset').onclick = () => { if (confirm('¿Volver al inicio? Se pierde la prueba en curso (las pruebas ya hechas quedan registradas para no repetirlas).')) location.reload(); };
main();
})();
