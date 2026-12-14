(() => {
  'use strict';
  const isApp = /\/app\/?(?:index\.html)?$/.test(location.pathname);
  const variantDestination = /\/registrierung\/?(?:index\.html)?$/.test(location.pathname);
  const base = isApp || variantDestination ? '../' : './';
  const root = document.getElementById('root'), dialog = document.getElementById('journey');
  const A = window.FifaAnalytics;
  let variant = document.documentElement.dataset.fifaVariant || 'control', selectedTeam = localStorage.getItem('fifa-team') || 'Deutschland', screen = '', done = false, onboardingStep = 0;
  const esc = (v) => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const teams = ['Deutschland','Brasilien','Frankreich','Spanien'];
  const codes = {Deutschland:'DE',Brasilien:'BR',Frankreich:'FR',Spanien:'ES'};
  const track = (n,p={}) => A.track(n, { 'Lieblingsteam': selectedTeam, demo_variant: variant, ...p });
  const crest = (t) => `<div class="crest ${t==='Brasilien'?'brazil':t==='Frankreich'?'france':''}" aria-hidden="true">${codes[t] || 'FC'}</div>`;
  const toast = (text) => { const el=document.getElementById('toast');el.textContent=text;el.classList.add('visible');setTimeout(()=>el.classList.remove('visible'),3500); };
  const footer = () => `<footer class="footer"><div class="wrap"><div><strong>FIFA FAN EXPERIENCE · DEMO</strong><br>Fiktive Spiele und Inhalte. Keine offizielle FIFA-Anwendung. Keine echten Konten oder Benachrichtigungen.</div><a href="${base}studio.html">Demo-Steuerung ↗</a></div></footer>`;
  const header = () => `<div class="utility"><div class="wrap"><span>DEIN ZUGANG ZUR WELT DES FUSSBALLS</span><span>DE &nbsp; / &nbsp; DEUTSCH</span></div></div><header class="header wrap"><a class="brand" href="${base}" aria-label="FIFA Demo Startseite">FIFA</a><nav aria-label="Hauptnavigation"><a href="${base}#spiele" class="${!isApp?'active':''}">Spiele & Teams</a><a href="${base}#entdecken">Entdecken</a><a href="${base}app/" class="${isApp?'active':''}">Meine FIFA</a><a href="${base}#entdecken">Fan-Erlebnisse</a></nav><button class="account" data-action="${isApp?'profile':'register'}">${localStorage.getItem('fifa-registered')?'Mein Fan-Profil':'Meine FIFA ID'} &nbsp; ↗</button></header>`;
  const fixtures = [
    {a:'Deutschland',b:'Brasilien',date:'MORGEN · 20:45',venue:'FREUNDSCHAFTSSPIEL · FIKTIV',group:'Nationalteams'},
    {a:'Frankreich',b:'Spanien',date:'FREITAG · 21:00',venue:'FAN-SERIE · FIKTIV',group:'Nationalteams'},
    {a:'Brasilien',b:'Frankreich',date:'SAMSTAG · 18:30',venue:'FRAUENFUSSBALL · FIKTIV',group:'Frauenfußball'}
  ];
  const matchCard = (m,i) => `<button class="match-card" data-action="match" data-match="${i}" aria-label="Spiel ansehen: ${m.a} gegen ${m.b}"><div class="tag">${m.venue}</div><div class="match-teams"><div>${crest(m.a)}<span class="team-name">${m.a}</span></div><div class="time">${m.date.split(' · ')[1]}<small>${m.date.split(' · ')[0]}</small></div><div>${crest(m.b)}<span class="team-name">${m.b}</span></div></div><div class="match-bottom"><span>Spielvorschau & Statistiken</span><span>↗</span></div></button>`;
  function renderWeb(){
    root.innerHTML=header()+`<main><section class="hero"><div class="wrap"><div><div class="eyebrow">FÜR ALLE, DIE FUSSBALL FÜHLEN</div><h1>Dein Spiel.<br>Dein Team.<br><em>Deine Welt.</em></h1><p class="hero-copy">Die Vorfreude. Der Anpfiff. Dieser eine Moment.<br>Entdecke die Spiele deiner Teams und bleib ganz nah dran.</p><div class="hero-links"><a class="primary" href="#spiele">Spiele entdecken <span class="arrow">↗</span></a><button class="text-link" data-action="register" style="background:none;color:white;border-top:0;border-left:0;border-right:0">Dein Fan-Erlebnis starten</button></div></div><div class="hero-art" aria-label="Illustriertes Fußballstadion mit fiktiver Spielkarte"><div class="stadium"></div><div class="hero-number" aria-hidden="true">90</div><div class="pitch"><div class="pitch-line"></div></div><div class="floating-card"><div class="tag">DEIN NÄCHSTER FUSSBALLMOMENT</div><div class="match-teams"><div>${crest('Deutschland')}<span class="team-name">Deutschland</span></div><div class="time">20:45<small>MORGEN · DEMOSPIEL</small></div><div>${crest('Brasilien')}<span class="team-name">Brasilien</span></div></div><div class="card-footer"><span>Freundschaftsspiel</span><strong>Vorfreude inklusive ↗</strong></div></div><div class="float-label">✦ &nbsp; Dein Team. Immer dabei.</div></div></div></section><div class="ticker"><div class="wrap"><span class="ticker-label">AUS DER DEMO-SPIELWELT</span><span class="ticker-match">DEU <b>vs.</b> BRA &nbsp; Morgen, 20:45</span><span class="ticker-match">FRA <b>vs.</b> ESP &nbsp; Freitag, 21:00</span><span class="ticker-match">BRA <b>vs.</b> FRA &nbsp; Samstag, 18:30</span></div></div><section class="section wrap" id="spiele"><div class="section-head"><div><h2>Der nächste Anpfiff wartet.</h2><p>Deine Spiele. Ein Blick. Alles drin.</p></div><a class="section-link" href="#entdecken">Mehr entdecken ↗</a></div><div class="pills" role="group" aria-label="Spiele filtern"><button class="pill selected" data-filter="Alle Spiele">Alle Spiele</button><button class="pill" data-filter="Nationalteams">Nationalteams</button><button class="pill" data-filter="Frauenfußball">Frauenfußball</button><button class="pill" data-filter="Meine Teams">Meine Teams</button></div><div class="match-grid" id="match-grid">${fixtures.map(matchCard).join('')}</div></section><section class="section wrap" id="entdecken"><div class="section-head"><div><h2>Mehr als 90 Minuten.</h2><p>Mach aus jedem Spiel deinen Fußballmoment.</p></div></div><div class="feature-grid"><article class="feature dark"><div class="tag" style="color:#a5b9d7">MEINE FIFA</div><h3>Ein Team.<br>Deine ganze Welt.</h3><p>Speichere dein Lieblingsteam und finde die Spiele, die dich wirklich bewegen.</p><button class="primary" data-action="register">Team auswählen <span>↗</span></button><span class="orb"></span></article><article class="feature"><div class="tag mint">FÜR UNTERWEGS</div><h3>Der Anpfiff<br>kommt mit.</h3><p>Spielalarme, Match Centre und deine Teams. Entdecke die mobile Fan-Erlebniswelt.</p><button class="dark-button" data-action="handoff">App-Simulation öffnen <span>↗</span></button><span class="orb"></span></article></div></section></main>`+footer();
  }
  function renderApp(){
    const active=localStorage.getItem('fifa-activated')==='true';
    root.innerHTML=header()+`<main class="app-layout"><aside class="app-side"><div class="eyebrow">DEIN FAN-BEREICH</div><h2>Meine FIFA</h2><div class="app-nav"><a class="active" href="#">⌂ &nbsp; Für dich</a><a href="#app-spiele">◷ &nbsp; Meine Spiele</a><a href="#" data-action="profile">♡ &nbsp; Meine Teams</a><a href="#" data-action="play">◇ &nbsp; Play Zone</a><a href="${base}">↗ &nbsp; Zur Website</a></div></aside><div class="app-main"><p class="greeting">DEIN FUSSBALL. DEIN RHYTHMUS.</p><h1>Hallo, Fußballfan<span style="color:var(--blue)">.</span></h1><section class="app-banner"><div class="eyebrow">${active?'BEREIT FÜR DEN NÄCHSTEN ANPFIFF':'DEIN PERSÖNLICHER SPIELTAG'}</div><h2>${active?esc(selectedTeam)+' wartet auf dich.':'Näher an deinem Team.'}</h2><p>${active?'Dein Team ist gespeichert und dein Demo-Spielalarm ist aktiv. Entdecke jetzt das Match Centre.':'Dein Lieblingsteam, deine Spiele, deine Momente. Richte dein Fan-Erlebnis ein und verpass keinen Anpfiff.'}</p><button class="primary" data-action="${active?'centre':'onboard'}">${active?'Match Centre öffnen':'Mein Fan-Erlebnis einrichten'} <span>↗</span></button></section><section class="section" id="app-spiele"><div class="section-head"><div><h2>Dein nächster Spieltag</h2><p>Fiktive Begegnungen für deine Demo.</p></div><span class="tag mint">${active?'ALARM AKTIV':'FÜR DICH'}</span></div><div class="match-grid">${fixtures.slice(0,2).map(matchCard).join('')}</div></section><section class="section"><article class="feature"><div class="tag mint">PLAY ZONE</div><h3>Dein Tipp.<br>Dein Fußballgefühl.</h3><p>Wer gewinnt das nächste Demospiel? Gib deinen Tipp ab.</p><button class="dark-button" data-action="play">Jetzt tippen <span>↗</span></button><span class="orb"></span></article></section></div></main><nav class="app-bottom" aria-label="App-Navigation"><a href="#" class="active"><strong>⌂</strong>Für dich</a><a href="#app-spiele"><strong>◷</strong>Spiele</a><a href="#" data-action="profile"><strong>♡</strong>Meine Teams</a><a href="#" data-action="play"><strong>◇</strong>Play Zone</a></nav>`+footer();
  }
  function modal(html,name){screen=name;done=false;dialog.innerHTML=`<button class="dialog-close" aria-label="Schließen" data-action="close">×</button>${html}`;if(!dialog.open)dialog.showModal();}
  async function registration(){
    variant=(await A.variant('web')).value;
    track('FIFA ID Registrierung gestartet');
    drawRegistration();
  }
  function drawRegistration(){
    modal(`<div class="eyebrow">DEIN PERSÖNLICHER FAN-BEREICH</div><h2 id="dialog-title">${variant==='treatment'?'Dein Team. Ein Schritt.':'Deine FIFA ID beginnt hier.'}</h2><p>${variant==='treatment'?'Team wählen, Demo-Profil anlegen, loslegen. Ohne echte Anmeldung.':'Erstelle dein fiktives Fan-Profil und passe dein Erlebnis an.'}</p>${variant==='treatment'?'<div class="benefit">✓ Lieblingsteam bleibt gespeichert<br>✓ Deine Spiele direkt im Blick<br>✓ Einrichtung in einem Schritt</div>':''}<form id="registration" class="form-grid"><label>Lieblingsteam<select name="team">${teams.map(t=>`<option ${t===selectedTeam?'selected':''}>${t}</option>`).join('')}</select></label><label>Anzeigename<input name="name" autocomplete="off" required minlength="2" placeholder="Zum Beispiel: Fan Alex" value="Fan Alex"></label>${variant==='control'?'<div class="row"><label>Land<select name="country"><option>Deutschland</option><option>Österreich</option><option>Schweiz</option></select></label><label>Bevorzugter Wettbewerb<select name="competition"><option>Nationalteams</option><option>Frauenfußball</option></select></label></div><label>Welche Inhalte interessieren dich?<select name="interest"><option>Spiele und Ergebnisse</option><option>Nachrichten und Hintergründe</option><option>Spieltipps</option></select></label><div class="friction-message">Demo-Hürde: Zusätzliche Pflichtauswahl vor dem ersten persönlichen Inhalt.</div>':''}<label class="check"><input type="checkbox" name="consent" required>Ich verwende ausschließlich fiktive Angaben für diese Demo.</label><button class="dark-button" type="submit">Demo-Profil erstellen <span>↗</span></button><button class="secondary" type="button" data-action="help">Hilfe zur Einrichtung</button></form>`, 'registration');
  }
  function showMatch(i){
    const m=fixtures[i];track('Spiel geöffnet',{'Begegnung':m.a+' gegen '+m.b});
    modal(`<div class="tag">${m.venue}</div><h2 id="dialog-title">Dein nächster Fußballmoment.</h2><div class="match-teams"><div>${crest(m.a)}<strong>${m.a}</strong></div><div class="time">${m.date.split(' · ')[1]}<small>${m.date.split(' · ')[0]}</small></div><div>${crest(m.b)}<strong>${m.b}</strong></div></div><p>Speichere dein Team und behalte diese fiktive Begegnung im Blick.</p><div class="choice-grid">${[m.a,m.b].map(t=>`<button class="choice" data-action="team" data-team="${t}">${t} folgen</button>`).join('')}</div><button class="dark-button" style="width:100%" data-action="${isApp?'onboard':'register'}">${isApp?'Fan-Erlebnis einrichten':'Mit FIFA ID weitermachen'} <span>↗</span></button>`, 'match');
  }
  async function onboard(){
    variant=(await A.variant('app')).value;onboardingStep=0;
    drawOnboard();
  }
  function drawOnboard(){
    const short=variant==='treatment';
    const steps=short?2:4;
    let body='';
    if(onboardingStep===0){body=`<h2 id="dialog-title">Wem schlägt dein Fußballherz?</h2><p>${short?'Dein Team ist schon vorausgewählt. Bestätige es und entdecke deine Spiele.':'Wähle zuerst dein Lieblingsteam für dein persönliches Fan-Erlebnis.'}</p><div class="choice-grid">${teams.map(t=>`<button class="choice ${selectedTeam===t?'selected':''}" data-action="appteam" data-team="${t}">${crest(t)}${t}</button>`).join('')}</div><button class="dark-button" style="width:100%" data-action="onboard-next">Lieblingsteam bestätigen <span>↗</span></button>`;}
    else if(!short && onboardingStep===1){body=`<h2 id="dialog-title">Was begeistert dich?</h2><p>Bevor du zu deinen Spielen kommst, wähle deine bevorzugten Inhalte.</p><div class="choice-grid"><button class="choice selected" data-action="interest">Spiele und Ergebnisse</button><button class="choice" data-action="interest">Nachrichten</button><button class="choice" data-action="interest">Spieltipps</button><button class="choice" data-action="interest">Hintergründe</button></div><button class="dark-button" style="width:100%" data-action="onboard-next">Interessen speichern <span>↗</span></button>`;}
    else if(!short && onboardingStep===2){body=`<h2 id="dialog-title">Dein Fußballrhythmus.</h2><p>Ein weiterer Einrichtungsschritt vor dem Match Centre. Diese zusätzliche Hürde ist Teil der Demo.</p><div class="form-grid"><label>Wie oft möchtest du Neues entdecken?<select><option>Zu jedem Spieltag</option><option>Einmal pro Woche</option></select></label><button class="dark-button" data-action="onboard-next">Einstellungen speichern <span>↗</span></button><button class="secondary" data-action="help">Hilfe zur Einrichtung</button></div>`;track('Einrichtung erneut geöffnet',{'Hürde':'Zusätzliche Einrichtungsschritte'});}
    else {body=`<h2 id="dialog-title">Der Anpfiff bleibt bei dir.</h2><p>Aktiviere den simulierten Spielalarm für ${esc(selectedTeam)}. Es werden keine echten Push-Nachrichten versendet.</p><div class="benefit">◷ Erinnerung vor dem Anpfiff<br>⚽ Dein Team sofort im Match Centre</div><button class="dark-button" style="width:100%" data-action="activate">Spielalarm aktivieren <span>↗</span></button>`;}
    modal(`<div class="eyebrow">MEINE FIFA · EINRICHTUNG</div><div class="progress" aria-label="Schritt ${onboardingStep+1} von ${steps}">${Array.from({length:steps},(_,i)=>`<span class="${i<=onboardingStep?'on':''}"></span>`).join('')}</div>${body}`,'onboarding');
  }
  function centre(){
    if(!localStorage.getItem('fifa-activated'))return onboard();
    track('Match Centre geöffnet');
    const prior=localStorage.getItem('fifa-last-centre');
    if(prior && new Date(prior).toDateString()!==new Date().toDateString())track('Match Centre erneut besucht');
    localStorage.setItem('fifa-last-centre',new Date().toISOString());
    modal(`<div class="eyebrow">DEIN MATCH CENTRE</div><h2 id="dialog-title">Mittendrin. Auch von hier.</h2><div class="scoreboard"><div class="tag" style="color:#bdd4f2">FIKTIVES DEMOSPIEL · 67. MINUTE</div><div class="big-score">2 : 1</div><p>Deutschland &nbsp; gegen &nbsp; Brasilien</p></div><div class="stats-row"><b>54 %</b><span>Ballbesitz</span><b>46 %</b></div><div class="stats-row"><b>12</b><span>Torschüsse</span><b>8</b></div><div class="stats-row"><b>5</b><span>Ecken</span><b>3</b></div><p style="margin-top:20px">Dein Team ist eingerichtet. Beim nächsten Besuch findest du deine Spiele direkt hier.</p><button class="dark-button" style="width:100%" data-action="feedback">Dein Erlebnis bewerten <span>↗</span></button>`, 'centre');
  }
  async function native(kind){
    const field=(isApp?'app':'web')+(kind==='guide'?'Guide':'Survey');
    const id=FIFA_CONFIG.native[field];
    track(kind==='guide'?'Einrichtungshilfe angefragt':'Erlebnisbewertung angefragt');
    await window.FIFA_SDK_READY;
    if(id && window.engagement?.gs){
      done=true;dialog.close();window.engagement.gs.show(id);
    } else toast(kind==='guide'?'Die native Einrichtungshilfe ist noch nicht veröffentlicht.':'Die native Umfrage ist noch nicht veröffentlicht.');
  }
  function handoff(){
    track('App Übergabe geöffnet');
    if(window.amplitude)amplitude.flush();
    location.href=base+'app/';
  }
  document.addEventListener('click',async e=>{
    const f=e.target.closest('[data-filter]');if(f){document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('selected',b===f));const value=f.dataset.filter;document.getElementById('match-grid').innerHTML=fixtures.map((m,i)=>({m,i})).filter(({m})=>value==='Alle Spiele'||m.group===value||(value==='Meine Teams'&&[m.a,m.b].includes(selectedTeam))).map(({m,i})=>matchCard(m,i)).join('');track('Spielplan gefiltert',{'Filter':value});return;}
    const b=e.target.closest('[data-action]');if(!b)return;e.preventDefault();
    switch(b.dataset.action){
      case 'register':if(isApp)return onboard();return registration();
      case 'match':return showMatch(Number(b.dataset.match));
      case 'team':selectedTeam=b.dataset.team;localStorage.setItem('fifa-team',selectedTeam);track('Team ausgewählt');toast(selectedTeam+' ist dein Team.');b.classList.add('selected');break;
      case 'appteam':selectedTeam=b.dataset.team;localStorage.setItem('fifa-team',selectedTeam);drawOnboard();break;
      case 'onboard':return onboard();
      case 'onboard-next':if(onboardingStep===0){localStorage.setItem('fifa-team',selectedTeam);track('Lieblingsteam bestätigt');}onboardingStep++;return drawOnboard();
      case 'interest':b.classList.toggle('selected');break;
      case 'activate':track('Spielalarm aktiviert');localStorage.setItem('fifa-activated','true');done=true;dialog.close();renderApp();centre();break;
      case 'centre':return centre();
      case 'handoff':return handoff();
      case 'close':dialog.close();break;
      case 'help':return native('guide');
      case 'feedback':return native('survey');
      case 'profile':return modal(`<div class="eyebrow">DEIN FAN-PROFIL</div><h2 id="dialog-title">${esc(selectedTeam)}. Dein Team.</h2><p>Dein fiktives Profil bleibt zwischen Website und App-Simulation erhalten.</p><button class="dark-button" style="width:100%" data-action="onboard">Fan-Profil bearbeiten <span>↗</span></button>`,'profile');
      case 'play':return modal(`<div class="eyebrow">PLAY ZONE · DEMO</div><h2 id="dialog-title">Was sagt dein Fußballgefühl?</h2><p>Deutschland gegen Brasilien. Dein Tipp für das fiktive Demospiel?</p><div class="choice-grid"><button class="choice" data-action="prediction">Deutschland gewinnt</button><button class="choice" data-action="prediction">Brasilien gewinnt</button><button class="choice" data-action="prediction">Unentschieden</button></div>`,'play');
      case 'prediction':track('Spieltipps abgegeben',{'Tipp':b.textContent.trim()});toast('Dein Demo-Tipp ist gespeichert.');done=true;dialog.close();break;
    }
  });
  document.addEventListener('submit',e=>{
    if(e.target.id!=='registration')return;e.preventDefault();
    const data=new FormData(e.target);selectedTeam=String(data.get('team'));localStorage.setItem('fifa-team',selectedTeam);localStorage.setItem('fifa-registered','true');
    track('FIFA ID Registrierung abgeschlossen');done=true;dialog.close();renderWeb();
    modal(`<div class="success-mark">✓</div><h2 id="dialog-title">Dein Team ist dabei.</h2><p>Dein fiktives FIFA-Profil ist bereit. Nimm ${esc(selectedTeam)} jetzt mit in deine App-Erlebniswelt.</p><button class="dark-button" style="width:100%" data-action="handoff">In der App weitermachen <span>↗</span></button><button class="secondary" style="width:100%;margin-top:10px" data-action="feedback">Dein Erlebnis bewerten</button>`,'registered');
  });
  dialog.addEventListener('close',()=>{if(!done&&['registration','onboarding'].includes(screen)){track(isApp?'App Einrichtung abgebrochen':'Registrierung abgebrochen',{'Letzter Schritt':screen==='registration'?'FIFA ID Registrierung gestartet':String(onboardingStep+1)});}});
  document.addEventListener('change',e=>{if(e.target.closest('#registration')&&['country','competition','interest'].includes(e.target.name))track('Registrierung erneut geprüft',{'Hürde':'Zusätzliche Pflichtauswahl'});});
  window.FIFA_DEMO={applyWebVariant:(value)=>{if(isApp||sessionStorage.getItem('fifa-preview-variant')||!['control','treatment'].includes(value))return;document.documentElement.dataset.fifaVariant=value;if(variant!==value){variant=value;if(screen==='registration'&&dialog.open)drawRegistration();}},getState:()=>({surface:isApp?'app':'web',variant,team:selectedTeam,registered:!!localStorage.getItem('fifa-registered'),activated:!!localStorage.getItem('fifa-activated'),user_id:A.userId()})};
  if(isApp){renderApp();track('App geöffnet');}else{renderWeb();track('Spielplan angesehen');}
  if(variantDestination)registration();
})();
