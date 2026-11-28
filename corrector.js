/* =====================================================================
   CORRECTOR – corrige respuestas escritas y explica cada error
   al estilo del análisis de Gemini (qué pusiste / correcta / por qué).
   ===================================================================== */
(function (global) {
'use strict';

/* ---------- Normalización de texto ---------- */
const SPELL = {
  flavors: 'flavours', flavor: 'flavour', favorite: 'favourite', favorites: 'favourites',
  color: 'colour', colors: 'colours', organised: 'organized', organise: 'organize',
  organisers: 'organizers', criticised: 'criticized', harbor: 'harbour', tires: 'tyres',
  tire: 'tyre', neighbors: 'neighbours', neighbor: 'neighbour', programme: 'program',
  roentgen: 'rontgen', center: 'centre', theater: 'theatre', fryes: 'fries'
};
function norm(s) {
  s = String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  s = s.replace(/[’‘`´]/g, "'").replace(/'s\b/g, '').replace(/'/g, '')
       .replace(/-/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  s = s.split(' ').map(w => SPELL[w] || w).join(' ');
  s = s.replace(/\bevery where\b/g, 'everywhere')
       .replace(/\bworld war (2|two)\b/g, 'world war ii')
       .replace(/\bt v\b/g, 'tv');
  return s;
}
const tok = s => { const n = norm(s); return n ? n.split(' ') : []; };
const sing = w => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) ? w.slice(0, -1) : w;
function seqIndex(T, S, singular, from) {
  const A = singular ? T.map(sing) : T, B = singular ? S.map(sing) : S;
  outer: for (let i = from || 0; i <= A.length - B.length; i++) {
    for (let j = 0; j < B.length; j++) if (A[i + j] !== B[j]) continue outer;
    return i;
  }
  return -1;
}

/* ---------- Verbos ---------- */
const IRR = {
  be: 'was|been', beat: 'beat|beaten', become: 'became|become', begin: 'began|begun',
  break: 'broke|broken', bring: 'brought|brought', build: 'built|built', buy: 'bought|bought',
  catch: 'caught|caught', choose: 'chose|chosen', come: 'came|come', cut: 'cut|cut',
  do: 'did|done', draw: 'drew|drawn', drink: 'drank|drunk', drive: 'drove|driven',
  eat: 'ate|eaten', fall: 'fell|fallen', feed: 'fed|fed', feel: 'felt|felt', find: 'found|found',
  fly: 'flew|flown', forget: 'forgot|forgotten', freeze: 'froze|frozen', get: 'got|got/gotten',
  give: 'gave|given', go: 'went|gone', grow: 'grew|grown', have: 'had|had', hear: 'heard|heard',
  hide: 'hid|hidden', hit: 'hit|hit', hold: 'held|held', keep: 'kept|kept', know: 'knew|known',
  lead: 'led|led', learn: 'learned/learnt|learned/learnt', leave: 'left|left', lend: 'lent|lent',
  lose: 'lost|lost', make: 'made|made', meet: 'met|met', pay: 'paid|paid', put: 'put|put',
  read: 'read|read', ride: 'rode|ridden', ring: 'rang|rung', rise: 'rose|risen', run: 'ran|run',
  say: 'said|said', see: 'saw|seen', sell: 'sold|sold', send: 'sent|sent', set: 'set|set',
  shake: 'shook|shaken', show: 'showed|shown', sing: 'sang|sung', sink: 'sank|sunk', sit: 'sat|sat',
  speak: 'spoke|spoken', spend: 'spent|spent', spread: 'spread|spread', stand: 'stood|stood',
  steal: 'stole|stolen', swim: 'swam|swum', take: 'took|taken', teach: 'taught|taught',
  tell: 'told|told', think: 'thought|thought', throw: 'threw|thrown',
  understand: 'understood|understood', wear: 'wore|worn', win: 'won|won', write: 'wrote|written'
};
const DOUBLE = new Set(['stop', 'plan', 'prefer', 'ship', 'drop', 'chop', 'wrap', 'admit', 'control',
  'occur', 'refer', 'rob', 'shop', 'step', 'hop', 'regret', 'permit', 'commit']);
function regEd(b) {
  if (DOUBLE.has(b)) return b + b.slice(-1) + 'ed';
  if (b.endsWith('e')) return b + 'd';
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ied';
  return b + 'ed';
}
function forms(b) {
  let past, pp, regular = !IRR[b];
  if (IRR[b]) { [past, pp] = IRR[b].split('|').map(x => x.split('/')); }
  else { past = [regEd(b)]; pp = [regEd(b)]; }
  const s3 = /(s|sh|ch|x|o)$/.test(b) ? b + 'es' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ies' : b + 's';
  return { base: b, past, pp, s3, regular };
}

/* ---------- Verbo TO BE ---------- */
const BE2 = { 'will be': ['fut', null], 'has been': ['pperf', 's'], 'have been': ['pperf', 'p'], 'had been': ['pastperf', null] };
const BE1 = { is: ['pres', 's'], am: ['pres', 's'], are: ['pres', 'p'], was: ['past', 's'], were: ['past', 'p'] };
const ADV = new Set(['still', 'also', 'not', 'always', 'often', 'already', 'never', 'just', 'usually', 'first', 'then', 'soon', 'really']);
function beInfo(form) { const i = BE2[form] || BE1[form]; return i ? { form, tense: i[0], num: i[1] } : null; }
function findBe(T, f) {
  const c = [];
  for (let i = 0; i < T.length; i++) {
    let form = null, len = 0;
    const two = T[i] + ' ' + (T[i + 1] || '');
    if (BE2[two]) { form = two; len = 2; }
    else if (BE1[T[i]]) { form = T[i]; len = 1; }
    else if (T[i] === 'be' || T[i] === 'been') { form = T[i]; len = 1; }
    if (!form) continue;
    let k = i + len; while (k < T.length && ADV.has(T[k])) k++;
    const info = BE2[form] || BE1[form] || ['bare', null];
    c.push({ form, tense: info[0], num: info[1], idx: i, next: T[k] || '' });
    i += len - 1;
  }
  const isForm = w => f && (w === f.base || f.past.includes(w) || f.pp.includes(w) || w === f.s3 || w === f.base + 'ing');
  return c.find(x => isForm(x.next)) || c[0] || null;
}

const E = (code, msg) => ({ code, msg });
const PASSIVE = ['PP', 'PPP', 'PRP', 'FP'];
const TENSE_NAME = { pres: 'Present Simple', past: 'Past Simple', pperf: 'Present Perfect', fut: 'Future (will)' };
const BE_HINT = { pres: 'is / are', past: 'was / were', pperf: 'has been / have been', fut: 'will be' };
const KIND_OF_TENSE = { pres: 'PRP', past: 'PP', pperf: 'PPP', fut: 'FP' };
const cl = c => c ? ` (pista: <i>${c}</i>)` : '';

/* ---------- Diagnóstico del verbo ---------- */
function diagVerb(T, exp) {
  // exp: {kind, base, beForm, ans, clue}
  const f = forms(exp.base), errs = [], clue = cl(exp.clue);
  const has = arr => T.some(w => arr.includes(w));
  if (!T.length) return [E('vacio', 'No respondiste este punto.')];
  const be = findBe(T, f);

  if (PASSIVE.includes(exp.kind)) {
    const want = beInfo(exp.beForm);
    if (!be) {
      if (has(f.past) && !f.regular) errs.push(E('voz', `Pusiste el verbo en <b>voz activa</b> (<b>${T.find(w => f.past.includes(w))}</b>), pero el sujeto <b>no realiza</b> la acción: la <b>recibe</b>${clue}. Necesitás voz pasiva: <b>to be + participio</b>.`));
      else if (has(f.pp)) errs.push(E('falta_be', `Falta el verbo <b>TO BE</b> delante del participio. La voz pasiva siempre lleva <b>to be + participio</b> (acá: <b>${exp.beForm}</b>).`));
      else if (has([f.base, f.s3])) errs.push(E('voz', `Pusiste el verbo en <b>voz activa</b>, pero el sujeto <b>recibe</b> la acción${clue}. Necesitás voz pasiva: <b>to be + participio</b>.`));
      else errs.push(E('copia', `No encuentro el verbo <b>${f.base}</b> conjugado en tu respuesta. Revisá que esté bien escrito.`));
      return errs;
    }
    if (be.tense === 'bare') {
      errs.push(E('tiempo', `Escribiste <b>${be.form}</b> sin conjugar. Hay que elegir el tiempo del to be: acá va <b>${exp.beForm}</b>.`));
    } else if (be.tense !== want.tense) {
      if (want.tense === 'past' && be.tense === 'pres')
        errs.push(E('tiempo', `Usaste <b>${be.form}</b> (presente), pero esto ocurrió en el <b>pasado</b>${clue}. Todo lo que pasó en una fecha o época pasada lleva <b>was</b> (una cosa) o <b>were</b> (muchas cosas).`));
      else if (want.tense === 'past' && be.tense === 'pperf')
        errs.push(E('tiempo', `Usaste Present Perfect (<b>${be.form}</b>), pero en inglés <b>nunca</b> se usa Present Perfect con una fecha pasada ya terminada${clue}. Va Past Simple Passive: <b>was / were</b> + participio.`));
      else if (want.tense === 'pperf')
        errs.push(E('tiempo', `Esto pide <b>Present Perfect</b>${clue} (since / desde entonces hasta hoy): <b>has been</b> (una cosa) / <b>have been</b> (muchas). Vos usaste <b>${be.form}</b>.`));
      else if (want.tense === 'pres')
        errs.push(E('tiempo', `Es algo que pasa <b>actualmente o siempre</b>${clue} → <b>is</b> (una cosa) / <b>are</b> (muchas). Vos usaste <b>${be.form}</b>.`));
      else if (want.tense === 'fut')
        errs.push(E('tiempo', `Habla del <b>futuro</b>${clue} → <b>will be</b> + participio. Vos usaste <b>${be.form}</b>.`));
      else errs.push(E('tiempo', `El tiempo verbal no es correcto: va <b>${exp.beForm}</b>, no <b>${be.form}</b>.`));
    } else if (want.num && be.num && be.num !== want.num) {
      errs.push(E('numero', want.num === 's'
        ? `El sujeto es <b>singular</b> (una sola cosa, "it") → <b>${exp.beForm}</b>, no <b>${be.form}</b>.`
        : `El sujeto es <b>plural</b> (muchas cosas, "they") → <b>${exp.beForm}</b>, no <b>${be.form}</b>.`));
    }
    const nx = be.next;
    if (f.pp.includes(nx)) { /* participio OK */ }
    else if (f.past.includes(nx)) errs.push(E('columna', `Después del to be va la <b>3ra columna</b> (participio: <b>${f.pp[0]}</b>), no la 2da columna (<b>${nx}</b>).`));
    else if (nx === f.base || nx === f.s3) errs.push(E('participio', `Escribiste <b>${nx}</b> (infinitivo). Después del to be va el <b>participio</b>: <b>${f.pp[0]}</b>${f.regular ? ' (verbo regular: se le agrega <b>-ed</b>)' : ''}.`));
    else if (nx.endsWith('ing')) errs.push(E('participio', `Usaste la forma <b>-ing</b>. En la voz pasiva va el <b>participio</b>: <b>${f.pp[0]}</b>.`));
    else errs.push(E('copia', nx ? `Después del to be escribiste <b>${nx}</b>, pero el verbo de este punto es <b>${f.base}</b> → participio: <b>${f.pp[0]}</b>. Revisá el verbo y su ortografía.` : `Falta el participio de <b>${f.base}</b>: <b>${f.pp[0]}</b>.`));
    return errs;
  }

  // ---- se esperaba VOZ ACTIVA ----
  if (be && (f.pp.includes(be.next) || f.past.includes(be.next) || be.next === f.base)) {
    if (exp.kind === 'PI') errs.push(E('intransitivo', `El verbo <b>${f.base}</b> no se usa en voz pasiva: no hay nadie que le "haga" la acción al sujeto. Va en <b>voz activa</b>, sin to be.`));
    else errs.push(E('voz', `Acá el sujeto <b>realiza</b> la acción (no la recibe)${clue}, así que va en <b>voz activa</b>, sin to be.`));
    return errs;
  }
  const ppOnly = T.find(w => f.pp.includes(w) && !f.past.includes(w));
  if (ppOnly) errs.push(E('columna', `Usaste la <b>3ra columna</b> (<b>${ppOnly}</b>) sin auxiliar. En Past Simple activo va la <b>2da columna</b>: <b>${f.past[0]}</b>.`));
  else if (has([f.base, f.s3]) && !has(f.past)) errs.push(E('tiempo', `Lo pusiste en presente, pero la acción ocurrió en el <b>pasado</b>${clue} → <b>${f.past[0]}</b>.`));
  else errs.push(E('copia', `Revisá el verbo y su ortografía: el verbo de este punto es <b>${f.base}</b> y la forma correcta es <b>${exp.ans}</b>.`));
  return errs;
}

/* ---------- Explicaciones (regla) ---------- */
function explainKind(kind, ans, base, clue) {
  const c = cl(clue);
  switch (kind) {
    case 'PP': return `El sujeto <b>recibe</b> la acción y es <b>pasado</b>${c}. Fórmula: <b>was</b> (una cosa) / <b>were</b> (muchas) + participio → <b>${ans}</b>.`;
    case 'PA': return `El sujeto <b>realiza</b> la acción y es <b>pasado</b>${c}. Va en Past Simple activo (2da columna) → <b>${ans}</b>.`;
    case 'PI': return `El verbo <b>${base}</b> no tiene voz pasiva (nadie "es ${base}-ado"). Es activo y pasado${c} → 2da columna: <b>${ans}</b>.`;
    case 'PPP': return `<i>Since / desde entonces</i> pide <b>Present Perfect</b>${c}, y el sujeto recibe la acción → <b>has been / have been</b> + participio → <b>${ans}</b>.`;
    case 'PRP': return `Algo que pasa <b>hoy / siempre</b>${c} y el sujeto recibe la acción → <b>is / are</b> + participio → <b>${ans}</b>.`;
    case 'FP': return `Habla del <b>futuro</b>${c} y el sujeto recibe la acción → <b>will be</b> + participio → <b>${ans}</b>.`;
    default: return `Respuesta correcta: <b>${ans}</b>.`;
  }
}
function explainS1(item) {
  const [s, a, h] = item;
  if (a === 'P') return `Es <b>PASIVA</b>: tiene <b>to be + participio</b> ("<b>${h}</b>"). El sujeto no hace la acción, la recibe.` +
    (/\bby\b/i.test(s) ? '' : ' Ojo: aunque no aparezca "by", sigue siendo pasiva.');
  return {
    adj: 'Es <b>ACTIVA</b>: el verbo to be va seguido de un <b>adjetivo o sustantivo</b>, no de un participio. Describe; nadie recibe una acción.',
    there: 'Es <b>ACTIVA</b>: "There is / There are" solo dice que algo <b>existe</b> (hay). Nadie recibe una acción.',
    perf: 'Es <b>ACTIVA</b>: "have / has + participio" es Present Perfect activo. Para ser pasiva necesitaría <b>been</b> (have been + participio).',
    act: 'Es <b>ACTIVA</b>: el sujeto es quien <b>realiza</b> la acción.',
    will: 'Es <b>ACTIVA</b>: "will + verbo" es futuro activo. La pasiva sería "will <b>be</b> + participio".'
  }[h] || 'Es <b>ACTIVA</b>.';
}

/* ---------- Parseo del texto con huecos ---------- */
function parseCloze(text) {
  const blanks = []; const parts = [];
  let last = 0; const re = /\[\[([^\]]+)\]\]/g; let m;
  while ((m = re.exec(text))) {
    parts.push(text.slice(last, m.index));
    const [verb, answers, kind, clue] = m[1].split('|');
    blanks.push({ verb, answers: answers.split('/'), kind, clue: clue || '' });
    parts.push(blanks.length - 1);
    last = re.lastIndex;
  }
  parts.push(text.slice(last));
  return { parts, blanks };
}

/* ---------- Corrección de cada tipo ---------- */
function gradeS1(item, user) {
  const u = norm(user).replace(/\s/g, '');
  const ok = u === item[1].toLowerCase() || u === (item[1] === 'P' ? 'passive' : 'active');
  const errs = [];
  if (!u) errs.push(E('vacio', 'No respondiste este punto.'));
  else if (!['a', 'p', 'active', 'passive'].includes(u)) errs.push(E('copia', 'Tenías que escribir <b>A</b> (Active) o <b>P</b> (Passive).'));
  else if (!ok) errs.push(E(item[1] === 'P' ? 'identificar_p' : 'identificar_a',
    item[1] === 'P' ? 'Marcaste Activa, pero la oración es <b>Pasiva</b>.' : 'Marcaste Pasiva, pero la oración es <b>Activa</b>.'));
  return { ok, pts: ok ? 1 : 0, max: 1, errs, correct: item[1], expl: explainS1(item) };
}

function gradeBlank(b, user) {
  const n = norm(user);
  const ok = b.answers.some(a => norm(a) === n);
  const errs = ok ? [] : diagVerb(tok(user), { kind: b.kind, base: b.verb, beForm: firstBe(b.answers[0]), ans: b.answers[0], clue: b.clue });
  if (!ok && !errs.length) errs.push(E('copia', `La forma correcta es <b>${b.answers[0]}</b>.`));
  return { ok, pts: ok ? 1 : 0, max: 1, errs, correct: b.answers.join(' / '), expl: explainKind(b.kind, b.answers[0], b.verb, b.clue) };
}
function firstBe(vp) {
  const t = tok(vp);
  const two = t[0] + ' ' + (t[1] || '');
  if (BE2[two]) return two;
  return BE1[t[0]] ? t[0] : null;
}

// item normalizado: {base, correct, vps[], subj, comps[], agent, req, clue, kind}
function gradeSentence(it, user) {
  const T = tok(user), errs = [];
  const max = 2;
  if (!T.length) return { ok: false, pts: 0, max, errs: [E('vacio', 'No respondiste este punto.')] };
  let vpIdx = -1;
  for (const v of it.vps) { const i = seqIndex(T, tok(v), false); if (i >= 0) { vpIdx = i; break; } }
  if (vpIdx < 0) {
    errs.push(...diagVerb(T, { kind: it.kind, base: it.base, beForm: firstBe(it.vps[0]), ans: it.vps[0], clue: it.clue }));
  } else {
    const before = T.slice(0, vpIdx).map(sing);
    const subj = tok(it.subj).map(sing);
    if (!subj.every(w => before.includes(w)))
      errs.push(E('sujeto', `El sujeto de la oración pasiva tiene que ser <b>${it.subj}</b> (lo que recibe la acción) y va <b>al principio</b>, antes del verbo.`));
  }
  for (const c of it.comps) {
    if (seqIndex(T, tok(c), true) < 0)
      errs.push(E('copia', `Falta o está mal copiado: <b>"${c}"</b>. Copiá con cuidado el resto de la oración, palabra por palabra.`));
  }
  if (it.agent) {
    const STOP = new Set(['the', 'a', 'an', 'of', 'from', 'de', 'about', 'and']);
    const compW = new Set(it.comps.flatMap(c => tok(c)).map(sing));
    const kw = tok(it.agent).filter(w => !STOP.has(w)).map(sing).filter(w => !compW.has(w));
    const byI = T.indexOf('by', Math.max(vpIdx, 0));
    if (byI >= 0) {
      const after = T.slice(byI + 1).map(sing);
      if (kw.some(w => !after.includes(w)))
        errs.push(E('agente', `Si ponés el agente, copialo <b>completo</b>: <b>by ${it.agent}</b>. No lo dejes cortado.`));
    } else {
      const head = kw[0];
      const subjW = tok(it.subj).map(sing);
      if (head && T.map(sing).includes(head) && !subjW.includes(head))
        errs.push(E('agente_sobra', `Dejaste <b>"${it.agent}"</b> metido en la oración sin <b>by</b>. En la pasiva, quien hace la acción va al final con <b>by</b>${it.req ? '' : ', o se elimina si es genérico (people, someone)'}.`));
      else if (it.req)
        errs.push(E('agente_falta', `Falta el agente: <b>by ${it.agent}</b>. Acá es información importante (quién lo hizo), así que no lo borres.`));
    }
  }
  const pts = vpIdx < 0 ? 0 : (errs.length ? 1 : 2);
  return { ok: pts === 2, pts, max, errs };
}

function s3Item(r) {
  const [active, base, correct, vp, subj, comps, agent, req] = r;
  const vps = vp.split('/');
  const be = beInfo(firstBe(vps[0]));
  const tense = be ? be.tense : 'past';
  return { prompt: active, base, correct, vps, subj, comps, agent, req, kind: KIND_OF_TENSE[tense],
    clue: `la oración original está en ${TENSE_NAME[tense]}`,
    expl: `La oración activa está en <b>${TENSE_NAME[tense]}</b>, y la pasiva conserva el mismo tiempo: <b>${BE_HINT[tense]}</b> + participio → <b>${vps[0]}</b>. El objeto (<b>${subj}</b>) pasa a ser el sujeto, y quien hace la acción va al final con <b>by</b>${req ? '' : ' (o se omite si no es importante)'}.` };
}
function s4Item(r) {
  const [time, note, base, correct, vp, subj, comps, agent, req] = r;
  const vps = vp.split('/');
  return { time, prompt: `${time} – ${note}`, base, correct, vps, subj, comps, agent, req, kind: 'PP',
    clue: `${time} es pasado`,
    expl: `<b>${time}</b> es un momento del pasado ya terminado → Past Simple Passive: <b>was</b> (una cosa) / <b>were</b> (muchas) + participio → <b>${vps[0]}</b>.` };
}

/* ---------- Corrección de una prueba completa ---------- */
function gradeTest(test, ans) {
  // ans = {s1:[], s2:[], s3:[], s4:[]}
  const cloze = parseCloze(test.s2);
  const sec = [
    { key: 's1', title: '1) Distinguish between Active and Passive voice', items: test.s1.map((it, i) => ({ prompt: it[0], user: ans.s1[i] || '', ...gradeS1(it, ans.s1[i]) })) },
    { key: 's2', title: '2) Complete the text with the verbs in the correct tense', items: cloze.blanks.map((b, i) => ({ prompt: clozeSnippet(cloze, i), user: ans.s2[i] || '', ...gradeBlank(b, ans.s2[i]) })) },
    { key: 's3', title: '3) Re-write the sentences into passive voice', items: test.s3.map((r, i) => { const it = s3Item(r); return { prompt: it.prompt, user: ans.s3[i] || '', correct: it.correct, expl: it.expl, ...gradeSentence(it, ans.s3[i]) }; }) },
    { key: 's4', title: '4) Write a description using passive voice', items: test.s4.map((r, i) => { const it = s4Item(r); return { prompt: it.prompt, user: ans.s4[i] || '', correct: it.correct, expl: it.expl, ...gradeSentence(it, ans.s4[i]) }; }) }
  ];
  let pts = 0, max = 0; const cats = {};
  sec.forEach(s => {
    s.pts = 0; s.max = 0;
    s.items.forEach(it => { s.pts += it.pts; s.max += it.max; it.errs.forEach(e => cats[e.code] = (cats[e.code] || 0) + 1); });
    pts += s.pts; max += s.max;
  });
  const nota = Math.round((pts / max) * 100) / 10;
  return { sections: sec, pts, max, nota, aprobado: nota >= 8.5, cats };
}
function clozeSnippet(cloze, i) {
  let txt = '';
  for (const p of cloze.parts) {
    if (typeof p === 'number') {
      if (p === i) { txt += ` ⟨_____ (${cloze.blanks[p].verb})⟩ `; break; }
      txt += ' ___ ';
    } else txt += p;
  }
  txt = txt.replace(/\s+/g, ' ');
  const k = txt.lastIndexOf('⟨');
  let start = Math.max(0, k - 70);
  const sp = txt.indexOf(' ', start); if (start > 0 && sp > 0 && sp < k) start = sp + 1;
  return (start > 0 ? '…' : '') + txt.slice(start).replace('⟨', '').replace('⟩', '').trim();
}

const CATEGORIAS = {
  tiempo: ['Tiempo verbal del TO BE', 'Mirá el "reloj" de la oración: fecha pasada → was/were; since → has/have been; every day → is/are; future → will be.'],
  numero: ['Singular / plural', 'Una cosa (it) → was / is / has been. Muchas cosas (they) → were / are / have been.'],
  columna: ['2da vs 3ra columna', 'Past Simple activo = 2da columna (grew, ate). Después de to be = 3ra columna (grown, eaten).'],
  participio: ['Participio (-ed / 3ra columna)', 'Después del to be nunca va el infinitivo: open → opened, give → given.'],
  voz: ['Activa vs pasiva', '¿El sujeto HACE la acción (activa) o la RECIBE (pasiva)? Si aparece "by + alguien", casi seguro es pasiva.'],
  intransitivo: ['Verbos sin pasiva', 'become, grow (crecer), arrive, rise, go, stay, return no tienen pasiva: siempre activos.'],
  falta_be: ['Falta el TO BE', 'Pasiva = to be + participio. Sin to be no hay pasiva.'],
  sujeto: ['Sujeto de la pasiva', 'El objeto de la oración activa pasa al principio como sujeto.'],
  copia: ['Copia cuidadosa', 'Releé la oración original y copiá cada palabra (sell ≠ see).'],
  agente: ['Agente completo', 'Si ponés "by...", copiá el sujeto completo: by millions of people (no "by millions").'],
  agente_sobra: ['Sujeto que quedó en el medio', 'El que hace la acción no queda en el medio: va al final con "by" o se elimina si es "people".'],
  agente_falta: ['Falta el agente', 'Si quien hizo la acción es importante (un nombre propio, un grupo concreto), poné "by ...".'],
  identificar_p: ['Reconocer la pasiva', 'Buscá to be + participio (is made, was invented), aunque no haya "by".'],
  identificar_a: ['Reconocer la activa', 'to be + adjetivo, There is/are y have + participio son ACTIVAS.'],
  vacio: ['Respuestas en blanco', 'Nunca dejes un punto vacío: escribí algo, siempre suma.']
};

const API = { norm, tok, forms, parseCloze, gradeTest, gradeS1, gradeBlank, gradeSentence, s3Item, s4Item, CATEGORIAS };
global.Corrector = API;
if (typeof module !== 'undefined') module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
