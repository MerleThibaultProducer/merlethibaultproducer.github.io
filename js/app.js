/* Portfolio – Thibault Merle : fonctionnement du site (navigation, langues, affichage). Rien à modifier ici pour changer le contenu. */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const NAV = () => [{label:t("home"),route:"#/"},...SECTIONS,{label:t("infos"),route:"#/infos"}];
/* ---------- Langue (FR / EN) ---------- */
const UI = {
  fr:{home:"Accueil",infos:"Infos",seeProjects:"Voir mes projets",contactMe:"Me contacter",prev:"Projet précédent",next:"Projet suivant",others:"Autres projets",legal:"Informations légales",contact:"Contact",mainNav:"Navigation principale",linkedin:"LinkedIn (nouvel onglet)",portrait:"Portrait de",cvDl:"Télécharger le CV couleur",cvDlNb:"Télécharger le CV imprimable",cvView:"Aperçu du CV",nightMode:"Passer en mode nuit",dayMode:"Passer en mode jour",toTop:"Haut de la page",backCat:"Retour :",cvAlt:"CV de",zoom:"Agrandir l'image",close:"Fermer",enlarged:"Image agrandie",imgToAdd:"Image à ajouter",langLabel:"Choisir la langue",group:"Groupe",members:"membres",newTab:"nouvel onglet",cvShort:"Mon CV",legalPage:"Mentions légales et confidentialité",skip:"Aller au contenu",brief:"En bref",ctx:"Contexte",myRole:"Mon rôle",result:"Résultat",decisions:"Mon rôle et mes décisions",updated:"Dernière mise à jour :"},
  en:{home:"Home",infos:"Info",seeProjects:"See my projects",contactMe:"Contact me",prev:"Previous project",next:"Next project",others:"Other projects",legal:"Legal notice",contact:"Contact",mainNav:"Main navigation",linkedin:"LinkedIn (new tab)",portrait:"Portrait of",cvDl:"Download colour CV",cvDlNb:"Download printable CV",cvView:"Preview CV",nightMode:"Switch to dark mode",dayMode:"Switch to light mode",toTop:"Back to top",backCat:"Back:",cvAlt:"CV of",zoom:"Enlarge image",close:"Close",enlarged:"Enlarged image",imgToAdd:"Image to add",langLabel:"Choose language",group:"Group",members:"members",newTab:"new tab",cvShort:"My CV",legalPage:"Legal notice and privacy",skip:"Skip to content",brief:"At a glance",ctx:"Context",myRole:"My role",result:"Result",decisions:"My role and decisions",updated:"Last updated:"}
};
let lang = "fr";
const t = k => UI[lang][k];
const q = (fr,en) => lang==="en" ? en : fr;
function setLang(l){
  lang = l==="en" ? "en" : "fr";
  SITE = lang==="en" ? SITE_EN : SITE_FR;
  PROJECTS = lang==="en" ? PROJECTS_EN : PROJECTS_FR;
  SECTIONS = lang==="en" ? SECTIONS_EN : SECTIONS_FR;
  document.documentElement.lang = lang;
  try{ localStorage.setItem("lang", lang); }catch(e){}
}
try{ setLang(localStorage.getItem("lang")); }catch(e){ setLang("fr"); }
/* Mode nuit : choix mémorisé, sinon réglage du système */
/* Le thème est toujours posé sur <html> : choix enregistré, sinon réglage de l'ordinateur (suivi tant qu'aucun choix n'est fait) */
const osDark = matchMedia("(prefers-color-scheme: dark)");
let themeChoisi = null; try{ themeChoisi = localStorage.getItem("theme"); }catch(e){}
/* Le thème ne change que les couleurs (CSS) : on met à jour le bouton sans redessiner la page, pour garder volets, vidéos et carrousels tels quels */
const poseTheme = () => {
  document.documentElement.dataset.theme = themeChoisi==="dark"||themeChoisi==="light" ? themeChoisi : osDark.matches ? "dark" : "light";
  const b = document.querySelector("[data-theme-toggle]");
  if(b){ const l = isDark() ? t("dayMode") : t("nightMode"); b.innerHTML = isDark() ? SUN : MOON; b.setAttribute("aria-label", l); b.title = l; }
};
poseTheme(); osDark.addEventListener("change", () => { if(!themeChoisi) poseTheme(); });
const isDark = () => document.documentElement.dataset.theme === "dark";
const MOON = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>`;
const SUN = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;

const srcset = (src, full) => (typeof IMG_M!=="undefined" && IMG_M[src]) ? ` srcset="${esc(src.replace(/(\.\w+)$/,"-m$1"))} 900w, ${esc(src)} ${IMG_M[src]}w" sizes="(max-width: 860px) 92vw, ${full?"100vw":"50vw"}"` : "";
function img(src, alt, fallback){ return src ? `<img src="${esc(src)}" alt="${esc(alt)}">` : esc(fallback); }

const MAIL_ICON = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 6.5 12 13l8.5-6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const CV_ICON = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9.5 12h5M9.5 15.5h5"/></svg>`;
const LINKEDIN_ICON = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10.5v6M8 7.5v.01M11.5 16.5v-6M11.5 13.2c0-1.6.9-2.7 2.3-2.7s2.2 1 2.2 2.7v3.3"/></svg>`;
function chrome(active){
  $("#brand").innerHTML = `<span class="bn"><span class="b1">${esc(SITE.prenom)}</span> <span class="b2">${esc(SITE.nom.toUpperCase())}</span></span><span class="brole">${esc(SITE.titre)}</span>`;
  document.body.classList.toggle("page-home", active === "#/");
  $("#nav").innerHTML = NAV().map(n => `<li><a data-go="${n.route}" role="link" tabindex="0" ${n.route===active?'aria-current="page"':''}>${n.label}</a></li>`).join("")
    + `<li class="lang" role="group" aria-label="${t("langLabel")}"><button type="button" data-lang="fr" aria-pressed="${lang==="fr"}" lang="fr" aria-label="Français">FR</button><span aria-hidden="true">/</span><button type="button" data-lang="en" aria-pressed="${lang==="en"}" lang="en" aria-label="English">EN</button><button type="button" class="theme-btn" data-theme-toggle aria-label="${isDark()?t("dayMode"):t("nightMode")}" title="${isDark()?t("dayMode"):t("nightMode")}">${isDark()?SUN:MOON}</button></li>`;
  document.querySelector("header nav").setAttribute("aria-label", t("mainNav"));
  $("#h-legal").textContent = t("legal"); $("#h-contact").textContent = t("contact");
  $(".skip").textContent = t("skip"); $("#lb").setAttribute("aria-label", t("enlarged")); $("#lb button").setAttribute("aria-label", t("close"));
  $("#legal").innerHTML = `<p>${SITE.legal.map(l=>`<span>${esc(l)}</span>`).join("")}<a data-go="#/mentions" role="link" tabindex="0">${t("legalPage")}</a></p>`;
  $("#contact").innerHTML = `<p class="f-name">${esc(SITE.prenom)} ${esc(SITE.nom)}<span>${esc(SITE.titre)}</span></p><p class="f-links"><a class="social" href="mailto:${esc(SITE.email)}">${MAIL_ICON}<span>${esc(SITE.email)}</span></a>`
    + `<a class="social" href="${esc(SITE.linkedin)}" target="_blank" rel="noopener" aria-label="${t("linkedin")}">${LINKEDIN_ICON}<span>LinkedIn</span></a>`
    + `<a class="social" data-go="#/infos" role="link" tabindex="0">${CV_ICON}<span>${t("cvShort")}</span></a></p>`;
}

/* Compétence de la page Infos : si une page la prouve (PREUVES dans contenu.js), le texte devient un lien vers elle */
function preuve(x){
  if(!Array.isArray(x)) return rich(x);
  const [go,fr,en]=PREUVES[x[1]], nom=lang==="en"&&en?en:fr;
  return `<a class="sk-go" data-go="${esc(go)}" role="link" tabindex="0" title="${q("Voir sur la page","See on the page")} ${esc(nom)}"><span class="sk-t">${rich(x[0])}</span><span class="sr"> (${q("voir","see")} : </span><span class="sk-p">${esc(nom)}</span><span class="sr">)</span></a>`;
}
function home(){
  /* Accueil : titre, présentation et photo, puis le montage des jeux, puis la frise */
  return `<div class="hero"><section class="home-intro">
    <div class="portrait" role="img" aria-label="${t("portrait")} ${esc(SITE.prenom)} ${esc(SITE.nom)}">${SITE.photoM ? `<img src="${esc(SITE.photo)}" srcset="${esc(SITE.photoM)} 600w, ${esc(SITE.photo)} 800w" sizes="(max-width: 700px) 190px, 490px" alt="">` : img(SITE.photo,"",SITE.prenom[0]+SITE.nom[0])}</div>
    <div class="home-txt">
      <div class="intro"><h1 class="home-h1">${esc(SITE.accueilTitre||SITE.titre)}</h1>${SITE.intro.map(p=>`<p>${rich(p)}</p>`).join("")}</div>
      <p class="cta"><a class="btn" data-go="#/pro" role="link" tabindex="0">${t("seeProjects")}</a>${SITE.email?`<a class="cta-mail" href="mailto:${esc(SITE.email)}">${t("contactMe")}</a>`:""}</p>
    </div>
  </section></div>${vitrine()}<div class="hero hero-frise">${frise()}</div>${principes()}`;
}
/* Frise des productions : une ligne dorée et un jalon par production */
function frise(){
  if(typeof FRISE==="undefined") return "";
  const en=lang==="en"; let prev="";
  const kind=j=>j.perso?q("Projet perso","Personal"):q("Promotion","Cohort");
  return `<div class="frise frise3" role="list" aria-label="${q("Mes productions","My productions")}">${FRISE.map(j=>{
    const d=en?j.when:j.quand, y=(d.match(/\d{4}/g)||[""]).pop(), ny=y!==prev; prev=y;
    const inner=`${ny?`<span class="fr-y">${y}</span>`:""}<span class="fr-dot" aria-hidden="true"></span><small>${esc(d.replace(/\s*\d{4}$/,""))}<span class="vh"> ${y}</span></small><b>${esc(en?j.en:j.fr)}</b><span class="fr-k">${esc(kind(j))}, ${esc((en?j.metaEn:j.metaFr).replace(/ · /g,", "))}</span>`;
    const cls="fr-j"+(j.perso?" perso":"")+(ny?" ny":"");
    return j.go?`<a class="${cls}" role="listitem" data-go="${esc(j.go)}" tabindex="0">${inner}</a>`:`<div class="${cls} off" role="listitem">${inner}</div>`;}).join("")}</div>`;
}
/* « Ma façon de produire » : quelques principes, chacun relié à la page qui le prouve (PRINCIPES dans contenu.js) */
function principes(){
  if(typeof PRINCIPES==="undefined") return "";
  const P = lang==="en" ? PRINCIPES.en : PRINCIPES.fr;
  return `<section class="principes" aria-labelledby="pr-h"><h2 id="pr-h">${esc(P.titre)}</h2><div class="pr-row">${P.items.map(([h,txt,go,lien])=>
    `<div class="pr"><h3>${esc(h)}</h3><p>${rich(txt)}</p><a class="pr-go" data-go="${esc(go)}" role="link" tabindex="0">${esc(lien)}</a></div>`).join("")}</div></section>`;
}
/* Vitrine : le montage de gameplay de tous les jeux ; la légende suit le jeu à l'écran (voir « timeupdate » plus bas) */
function vitrineCap(i){
  const [nom,go,pf,pe]=VITRINE.jeux[i];
  return `<a class="vt-go" href="${esc(go)}" data-go="${esc(go)}" role="link" tabindex="0"><b>${esc(nom)}</b>, ${esc(lang==="en"?pe:pf)}</a>`;
}
function vitrine(){
  if(typeof VITRINE==="undefined") return "";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return `<section class="bandeau bandeau-video vitrine" aria-label="${q("Les jeux produits","The games produced")}"><video src="${esc(matchMedia("(max-width: 760px)").matches?VITRINE.videoM:VITRINE.video)}" poster="${esc(VITRINE.poster)}" muted loop playsinline preload="none"${still?"":" data-lazy"} data-seg="${VITRINE.seg}" aria-label="${q("Montage de gameplay des jeux que j'ai produits","Gameplay montage of the games I produced")}"></video><span class="bv-cap" aria-live="off">${vitrineCap(0)}</span><button type="button" class="bv-btn" data-vtoggle aria-label="${still?q("Lire la vidéo","Play the video"):q("Mettre la vidéo en pause","Pause the video")}">${still?PLAY_ICON:PAUSE_ICON}</button></section>`;
}
/* Titre de vignette façon CV : « Exercice 2 » ou la date en doré, puis le titre */
function cardTitle(title,cat){
  if(cat) return `<small>${esc(cat)}</small>${esc(title)}`;
  let m = title.match(/^((?:Exercice|Exercise)\s+\d+)\s+–\s+(.+)$/);
  if(m) return `<small>${esc(m[1])}</small>${esc(m[2])}`;
  m = title.match(/^(.+?)\s+–\s+(\S.*\d{4})$/);
  if(m) return `<small>${esc(m[2])}</small>${esc(m[1])}`;
  return esc(title);
}
/* Ligne d'infos sous le titre, façon CV : « Producer · 4 équipes · 12 à 15 personnes » */
function cardMeta(p){
  const v=Object.values(p.infos||{}).slice(0,2);
  return v.length ? `<p class="cmeta"><b>${esc(v[0])}</b>${v[1]?`, ${esc(v[1])}`:""}</p>` : "";
}
/* Texte qui apparaît au survol d'une vignette : moteur, puis quelques repères */
const ENGINE_ICON = `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M12 12l8-4.6M12 12L4 7.4M12 12v9.2"/></svg>`;
function survol(s){
  return `<div class="survol" aria-hidden="true">${s.moteur?`<div class="sv-eng">${s.logos?`<span class="sv-logos">${s.logos.map(l=>`<img src="${esc(l)}" alt="" width="36" height="36">`).join("")}</span>`:s.logo?`<img src="${esc(s.logo)}" alt="" width="40" height="40">`:ENGINE_ICON}<span>${esc(s.moteur)}</span></div><i></i>`:""}<ul>${s.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;
}
function listing(sec){
  const items = PROJECTS[sec.key].filter(p => !p.wip);   // projets wip:true masqués jusqu'à leur mise à jour
  const cards = items.map(p => `<article class="card">
    <div class="thumb${p.img?" has-img":""}" data-go="#/${sec.key}/${esc(p.id)}" role="link" tabindex="0" aria-label="${esc(p.title)}">${img(p.img,p.title,p.title[0])}${p.survol?survol(p.survol):""}</div>
    ${p.etiq?`<span class="etiq">${p.etiq==="auto"?q("Autoformation","Self-training"):q("Exercice Game Sup","Game Sup exercise")}</span>`:""}<h3>${cardTitle(p.title,p.cat&&p.date?`${p.cat}, ${p.date.charAt(0).toLowerCase()+p.date.slice(1)}`:p.cat?String(p.cat).replace(/ · (\S)/g,(m,c)=>", "+c.toLowerCase()):p.cat)}</h3>${cardMeta(p)}<p class="cdesc">${esc(p.carte||p.desc)}</p>
    <a class="go" data-go="#/${sec.key}/${esc(p.id)}" role="link" tabindex="0">${q("Voir le projet","See the project")}</a></article>`).join("");
  return `<div class="list-head"><h1>${sec.label}</h1><p class="lead">${sec.intro}</p></div>
  <div class="stage"><h2 class="sr">${q("Liste des projets","Project list")}</h2>${items.length ? `<div class="grid${items.length<=4?" few":""}${sec.key==="perso"?" exo":""}" data-n="${items.length}">${cards}</div>` : `<div class="empty">Aucun projet pour le moment.</div>`}</div>`;
}

const tipNote = (label, key) => {
  const N = (typeof NOTES_FR==="undefined") ? null : (lang==="en" ? NOTES_EN : NOTES_FR)[key];
  if(!N) return label;
  const id = "tip-" + key;
  return `<span class="tip"><button type="button" class="tip-btn" aria-expanded="false" aria-controls="${id}">${label}</button>`
    + `<span class="tip-pop" id="${id}" role="tooltip"><span class="tip-t">${esc(N.titre)}</span><span class="tip-p">${esc(N.texte)}</span>`
    + (N.calcul ? `<span class="tip-calc">${N.calcul.map(x=>`<span>${esc(x)}</span>`).join("")}</span>` : "")
    + (N.sources ? `<span class="tip-src">${N.sources.map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join("")}</span>` : "")
    + `</span></span>`;
};
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*([^*]+)\*/g,"<em>$1</em>").replace(/==(.+?)==/g,"<mark>$1</mark>").replace(/\[\[(.+?)\|([\w-]+)\]\]/g,(m,l,k)=>tipNote(l,k));
/* Bulles : survol sur ordinateur, toucher sur mobile, Échap pour fermer */
document.addEventListener("click", e => {
  const btn = e.target.closest(".tip-btn");
  document.querySelectorAll(".tip.open").forEach(t => { if(!btn || t !== btn.parentNode){ t.classList.remove("open"); t.querySelector(".tip-btn").setAttribute("aria-expanded","false"); } });
  if(btn){ const t = btn.parentNode, o = t.classList.toggle("open"); btn.setAttribute("aria-expanded", String(o)); }
});
document.addEventListener("keydown", e => { if(e.key==="Escape") document.querySelectorAll(".tip.open").forEach(t => { t.classList.remove("open"); t.querySelector(".tip-btn").setAttribute("aria-expanded","false"); }); });
const LENS = '<span class="lens" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M10.5 8v5M8 10.5h5"/></svg></span>';

/* Pièces communes des workflows Jira : flèches (droite, gauche, bas, haut) et case de statut (todo, prog, done) */
const flR=(x,y)=>`<polygon points="${x},${y} ${x-6},${y-4} ${x-6},${y+4}" class="m"/>`, flL=(x,y)=>`<polygon points="${x},${y} ${x+6},${y-4} ${x+6},${y+4}" class="m"/>`,
  flD=(x,y)=>`<polygon points="${x},${y} ${x-4},${y-6} ${x+4},${y-6}" class="m"/>`, flU=(x,y)=>`<polygon points="${x},${y} ${x-4},${y+6} ${x+4},${y+6}" class="m"/>`;
const statut=(x,y,w,l,c)=>c==="todo"?`<rect x="${x}" y="${y}" width="${w}" height="40" rx="4" class="ob"/><text x="${x+w/2}" y="${y+25}" text-anchor="middle" class="t" font-size="13" font-weight="600">${l}</text>`
  :`<rect x="${x}" y="${y}" width="${w}" height="40" rx="4" class="${c==="prog"?"navy":"gold"}"/><text x="${x+w/2}" y="${y+25}" text-anchor="middle" ${c==="prog"?'class="ond"':'fill="#152F5C"'} font-size="13" font-weight="600">${l}</text>`;
const SCHEMAS = {
squads(){
  const T=(x,y,s,c="t",w=400,a="start",fs=12.5)=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}" font-size="${fs}" font-weight="${w}">${s}</text>`;
  let o=`<svg viewBox="0 0 760 440" xmlns="http://www.w3.org/2000/svg">`;
  o+=`<rect x="200" y="8" width="360" height="72" rx="4" class="ob"/>`+T(380,36,q("Transverse · 3","Transverse · 3"),"t",700,"middle",14)+T(380,60,q("Directeur créatif · Producer · Tech Artist","Creative Director · Producer · Tech Artist"),"m",400,"middle");
  o+=`<path d="M380 80V100M195 100H565M195 100V120M565 100V120" class="ln2"/>`;
  const S=(x,titre,sous,m)=>{let s=`<rect x="${x}" y="120" width="350" height="200" rx="4" class="ob"/><rect x="${x}" y="120" width="350" height="36" rx="4" class="navy"/>`+T(x+16,143,titre,"ond",700,"start",14)+T(x+16,178,sous,"m",400,"start",12);
    m.forEach((p,i)=>{const y=204+i*20; s+=p[1]?`<circle cx="${x+20}" cy="${y-4}" r="4" class="gold"/>`+T(x+32,y,p[0],"g",600):T(x+32,y,p[0]);}); return s;};
  o+=S(20,q("Squad Gameplay · 6","Gameplay squad · 6"),q("Combat, IA, personnage","Combat, AI, character"),[["Lead Game Designer"],["Gameplay Designer"],[q("2 Gameplay Programmers","2 Gameplay Programmers")],["Character Artist"],[q("Animateur gameplay","Gameplay Animator"),1]]);
  o+=S(390,q("Squad World · 6","World squad · 6"),q("Niveaux, environnement, narration, son","Levels, environment, narrative, sound"),[["Lead Environment Artist"],["Environment / Props Artist"],[q("2 Level Designers","2 Level Designers")],["Narrative Designer"],["Sound Designer",1]]);
  o+=`<circle cx="24" cy="340" r="4" class="gold"/>`+T(34,344,q("Les deux goulots de la Vertical Slice","The two Vertical Slice bottlenecks"),"m",400,"start",12);
  o+=`<rect x="20" y="358" width="720" height="72" rx="4" class="ob" stroke-dasharray="5 4"/>`+T(36,382,q("Prestataires · External","Vendors · External"),"t",700,"start",13.5);
  o+=T(36,404,q("QA Studio (référent : producer) · Animation Studio (référent : animateur gameplay)","QA Studio (contact: producer) · Animation Studio (contact: gameplay animator)"),"m",400,"start",12);
  o+=T(36,422,q("Art Studio (référent : lead environment artist) · Music Composer","Art Studio (contact: lead environment artist) · Music Composer"),"m",400,"start",12);
  return o+`</svg>`;
},
bugflow(){
  const B=statut, R=flR, D=flD, U=flU;
  const S=[["Open","todo"],["Triage","todo"],["To Fix","todo"],["In Progress","prog"],["Fixed","prog"],["Closed","done"]], w=100, g=24, x=i=>20+i*(w+g), y=96;
  let o=`<svg viewBox="0 0 760 290" xmlns="http://www.w3.org/2000/svg">`;
  o+=`<text x="20" y="22" class="m" font-size="12" letter-spacing="1.2">${q("WORKFLOW DES BUGS","BUG WORKFLOW")}</text>`;
  S.forEach((st,i)=>{o+=B(x(i),y,w,st[0],st[1]); if(i<5) o+=`<path d="M${x(i)+w} ${y+20}H${x(i+1)-2}" class="axis" fill="none" stroke-width="1.4"/>`+R(x(i+1),y+20);});
  const c=i=>x(i)+w/2;
  o+=`<path d="M${c(4)} ${y}V60H${c(2)}V${y-2}" class="axis" fill="none" stroke-width="1.4"/>`+D(c(2),y);
  o+=`<text x="${(c(2)+c(4))/2}" y="52" text-anchor="middle" class="t" font-size="12.5" font-weight="600">Reopen<tspan class="m" font-weight="400">${q(" : le correctif ne tient pas",": the fix does not hold")}</tspan></text>`;
  o+=`<path d="M${c(1)} ${y+40}V176H${c(5)}V${y+42}" class="axis" fill="none" stroke-width="1.4"/>`+U(c(5),y+40);
  o+=`<text x="${(c(1)+c(5))/2}" y="196" text-anchor="middle" class="t" font-size="12.5" font-weight="600">Rejected<tspan class="m" font-weight="400"> · Won't Do · Duplicate · Cannot Reproduce</tspan></text>`;
  o+=`<text x="${c(4)+w/2+g/2}" y="${y+58}" text-anchor="middle" class="t" font-size="12.5" font-weight="600">Verified</text><text x="${c(4)+w/2+g/2}" y="${y+73}" text-anchor="middle" class="m" font-size="12">${q("résolution Done","resolution Done")}</text>`;
  const L=[[q("À faire","To do"),"todo"],[q("En cours","In progress"),"prog"],[q("Terminé : résolution obligatoire","Done: resolution required"),"done"]];
  let lx=20; L.forEach(l=>{o+=l[1]==="todo"?`<rect x="${lx}" y="236" width="14" height="14" rx="3" class="ob"/>`:`<rect x="${lx}" y="236" width="14" height="14" rx="3" class="${l[1]==="prog"?"navy":"gold"}"/>`; o+=`<text x="${lx+22}" y="248" class="m" font-size="12">${l[0]}</text>`; lx+=l[1]==="done"?0:150;});
  o+=`<text x="20" y="276" class="m" font-size="12">${q("Contrôle : statusCategory = Done AND resolution = Unresolved doit renvoyer 0","Check: statusCategory = Done AND resolution = Unresolved must return 0")}</text></svg>`;
  return o;
},
riskflow(){
  const R=flR, Lf=flL, D=flD, U=flU;
  const w=140, x=i=>20+i*190, y=84, c=i=>x(i)+w/2;
  const B=(i,l,k)=>statut(x(i),y,w,l,k);
  const P=d=>`<path d="${d}" class="axis" fill="none" stroke-width="1.4"/>`;
  let o=`<svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg">`;
  o+=`<text x="20" y="22" class="m" font-size="12" letter-spacing="1.2">${q("WORKFLOW DES RISQUES","RISK WORKFLOW")}</text>`;
  o+=B(0,"Identified","todo")+B(1,"Monitoring","prog")+B(2,"Mitigating","prog")+B(3,"Closed","done");
  o+=P(`M${x(0)+w} ${y+20}H${x(1)-2}`)+R(x(1),y+20);
  o+=P(`M${x(1)+w} ${y+13}H${x(2)-2}`)+R(x(2),y+13)+P(`M${x(2)} ${y+27}H${x(1)+w+2}`)+Lf(x(1)+w,y+27);
  o+=P(`M${x(2)+w} ${y+20}H${x(3)-2}`)+R(x(3),y+20);
  o+=`<text x="${(x(1)+w+x(2))/2}" y="${y-8}" text-anchor="middle" class="m" font-size="12">${q("signal d'alerte","warning signal")}</text>`;
  o+=P(`M${c(3)} ${y}V52H${c(1)}V${y-2}`)+D(c(1),y);
  o+=`<text x="${(c(1)+c(3))/2}" y="44" text-anchor="middle" class="t" font-size="12.5" font-weight="600">Reopen<tspan class="m" font-weight="400">${q(" : la résolution est vidée",": the resolution is cleared")}</tspan></text>`;
  o+=P(`M${c(0)} ${y+40}V160H${c(3)}V${y+42}`)+U(c(3),y+40);
  o+=`<text x="${(c(0)+c(3))/2}" y="180" text-anchor="middle" class="t" font-size="12.5" font-weight="600">Close<tspan class="m" font-weight="400">${q(" depuis tout statut · Mitigated · Occurred · Obsolete"," from any status · Mitigated · Occurred · Obsolete")}</tspan></text>`;
  o+=`<rect x="20" y="212" width="720" height="96" rx="4" class="ob"/>`;
  o+=`<text x="40" y="240" class="t" font-size="13.5" font-weight="600">Risk score = Probability (1-5) × Impact (1-5)</text><text x="40" y="260" class="m" font-size="12">${q("Calculé par une automatisation à chaque modification, jamais saisi à la main","Calculated by an automation on every change, never typed by hand")}</text>`;
  [["#B5524F",q("15 et plus : à traiter en premier","15 and above: handle first")],["#C98200",q("8 à 14 : à surveiller","8 to 14: monitor")],["#2F6B4F",q("7 et moins : acceptable","7 and below: acceptable")]].forEach((k,i)=>{const cx=48+i*236;o+=`<circle cx="${cx}" cy="286" r="6" fill="${k[0]}"/><text x="${cx+14}" y="290" class="t" font-size="12">${k[1]}</text>`;});
  return o+`</svg>`;
},
autoflow(){
  const H=[q("QUAND","WHEN"),q("SEULEMENT SI","ONLY IF"),q("ALORS","THEN")], X=[20,270,520], w=220, h=40;
  const Rw=[[q("Sous-tâche créée","Subtask created"),q("Type = Sub-task","Type = Sub-task"),q("Squad copiée de la Story","Squad copied from the Story")],
    [q("Sous-tâche passée In Progress","Subtask moved to In Progress"),q("Story parente en To Do","Parent Story in To Do"),q("Story passée In Progress","Story moved to In Progress")],
    [q("Bug créé","Bug created"),q("Highest ou Blocker","Highest or Blocker"),q("Commentaire et e-mail","Comment and email")],
    [q("Probabilité ou impact modifié","Probability or impact changed"),q("Type = Risk","Type = Risk"),"Risk score = P × I"],
    [q("Essais ou occurrences modifiés","Attempts or occurrences changed"),q("Bug avec au moins un essai","Bug with at least one attempt"),q("Repro rate et likelihood","Repro rate and likelihood")]];
  let o=`<svg viewBox="0 0 760 342" xmlns="http://www.w3.org/2000/svg">`;
  H.forEach((t,i)=>o+=`<text x="${X[i]}" y="22" class="m" font-size="12" letter-spacing="1.2">${t}</text>`);
  Rw.forEach((r,j)=>{const y=36+j*(h+12);
    r.forEach((t,i)=>{o+=i<2?`<rect x="${X[i]}" y="${y}" width="${w}" height="${h}" rx="4" class="ob"/><text x="${X[i]+14}" y="${y+25}" class="t" font-size="12.5">${t}</text>`
      :`<rect x="${X[i]}" y="${y}" width="${w}" height="${h}" rx="4" class="navy"/><text x="${X[i]+14}" y="${y+25}" class="ond" font-size="12.5" font-weight="600">${t}</text>`;
      if(i<2) o+=`<path d="M${X[i]+w} ${y+20}H${X[i+1]-2}" class="axis" fill="none" stroke-width="1.4"/>`+flR(X[i+1],y+20);});
  });
  o+=`<text x="20" y="322" class="m" font-size="12">${q("Aucune règle ne fait passer un ticket en Done : la validation reste une décision humaine.","No rule moves a work item to Done: approval remains a human decision.")}</text></svg>`;
  return o;
},
marche(){
  const bars=[[q("2024","2024"),2.14,"#317AC1"],[q("2029 (prévision)","2029 (forecast)"),3.72,"#94670A"]];
  const x0=190,sc=(640-x0)/4.2;
  let o=`<svg viewBox="0 0 700 270" xmlns="http://www.w3.org/2000/svg">`;
  o+=`<text x="${x0}" y="22" class="m" font-size="12" letter-spacing="1.2">${q("MARCHÉ AFRICAIN DU JEU VIDÉO · MILLIARDS DE DOLLARS","AFRICAN VIDEO GAME MARKET · $ BILLION")}</text>`;
  bars.forEach((b,i)=>{const y=44+i*66,w=b[1]*sc;
    o+=`<text x="${x0-14}" y="${y+30}" text-anchor="end" class="t" font-size="13" font-weight="500">${b[0]}</text><rect x="${x0}" y="${y}" width="${w}" height="44" fill="${b[2]}"/><text x="${x0+w-12}" y="${y+29}" text-anchor="end" font-size="16" font-weight="600" fill="#fff">${q(String(b[1]).replace(".",",")+" Md$","$"+b[1]+" bn")}</text>`;});
  o+=`<path d="M${x0+2.14*sc+40} 66C${x0+2.14*sc+80} 66 ${x0+2.14*sc+80} 110 ${x0+2.14*sc+40} 110" class="ln"/><text x="${x0+2.14*sc+92}" y="94" class="g" font-size="13" font-weight="600">≈ +${q("11,6 % / an","11.6% / yr")}</text>`;
  o+=`<path d="M${x0} 186H640" class="axis"/>`;
  o+=`<text x="${x0}" y="212" class="t" font-size="12.5"><tspan font-weight="600">${q("Monde","World")}</tspan>${q(" :",":")} 272,86 → 426,02 Md$ (≈ +9,3 %${q(" / an"," / yr")})</text>`.replace("272,86 → 426,02 Md$ (≈ +9,3 %",q("272,86 → 426,02 Md$ (≈ +9,3 %","$272.86 bn → $426.02 bn (≈ +9.3%"));
  o+=`<text x="${x0}" y="236" class="m" font-size="12">${q("Part de l'Afrique : environ 0,8 % du marché mondial en 2024, 0,9 % en 2029","Africa's share: about 0.8% of the world market in 2024, 0.9% in 2029")}</text></svg>`;
  return o;
},
orga(){
  /* Schéma sobre : intervenants et producer, reliés aux 4 groupes (effectifs tirés d'EQUIPES_FDA, producer non compté) */
  const G=["Le Castor et l'Écureuil","Project GLOW","Insight","The Flowering Dead"];
  const E = typeof EQUIPES_FDA!=="undefined" ? EQUIPES_FDA : [];
  const n = i => E[i] ? ["design","art"].reduce((s,k)=>s+E[i][k].filter(m=>m.role!=="Producer").length,0) : 0;
  const tot = G.reduce((s,_,i)=>s+n(i),0);
  let o=`<svg viewBox="0 0 520 340" xmlns="http://www.w3.org/2000/svg">`;
  const top=(x,t,s)=>`<rect x="${x}" y="8" width="200" height="58" rx="4" class="navy"/><text x="${x+100}" y="33" text-anchor="middle" class="ond" font-size="15" font-weight="700">${t}</text><text x="${x+100}" y="53" text-anchor="middle" class="ond" opacity=".8" font-size="12.5">${s}</text>`;
  o+=top(20,q("Intervenants","Instructors"),q("rôle des éditeurs","acting as publishers"));
  o+=top(300,"Producer",q("suivi et communication","tracking and communication"));
  o+=`<path d="M220 37H300M260 37V96" class="ln2"/>`;
  o+=`<rect x="10" y="96" width="500" height="200" rx="6" class="zone"/>`;
  G.forEach((g,i)=>{const x=26+(i%2)*240,y=112+Math.floor(i/2)*92,c=x+114;
    o+=`<rect x="${x}" y="${y}" width="228" height="76" rx="4" class="sb"/>`;
    o+=`<text x="${c}" y="${y+30}" text-anchor="middle" class="t" font-size="14.5" font-weight="700">${g}</text>`;
    o+=`<text x="${c}" y="${y+54}" text-anchor="middle" class="m" font-size="13">${n(i)} ${q("personnes · 2 référents","people · 2 leads")}</text>`;
  });
  o+=`<text x="260" y="324" text-anchor="middle" class="m" font-size="13">${tot?`${tot} ${q("personnes au total, des dailies dans chaque groupe","people in total, with dailies in each group")}`:q("Des dailies dans chaque groupe","Dailies in each group")}</text></svg>`;
  return o;
},
planning(){
  const x0=36,dw=(724-36)/29,X=d=>x0+d*dw;
  const wk=[3,4,10,11,17,18,24,25];
  let o=`<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg">`;
  wk.forEach(d=>o+=`<rect x="${X(d)}" y="34" width="${dw}" height="196" class="m" fill-opacity=".13"/>`);
  o+=`<rect x="${X(5)}" y="34" width="${5*dw}" height="196" fill="#B5524F" fill-opacity=".2"/><text x="${X(5)+2.5*dw}" y="26" text-anchor="middle" font-size="12" font-weight="500" fill="#B5524F">${q("Crise de mi-parcours","Mid-course crisis")}</text>`;
  o+=`<rect x="${X(15)}" y="34" width="${14*dw}" height="196" fill="#2F6B4F" fill-opacity=".16"/><text x="${X(15)+7*dw}" y="26" text-anchor="middle" font-size="12" font-weight="500" fill="#2F6B4F">Playtests</text>`;
  const S=[["Sprint 1",0,3],["Sprint 2",5,11],["Sprint 3",16,8],["Sprint 4",26,3]];
  S.forEach((a,i)=>{o+=`<rect x="${X(a[1])+1}" y="52" width="${a[2]*dw-2}" height="30" class="navy"/><text x="${X(a[1])+a[2]*dw/2}" y="72" text-anchor="middle" class="ond" font-size="${a[2]<4?11:12}" font-weight="500">${a[2]<4?a[0].replace("Sprint ","S"):a[0]}</text>`;});
  o+=`<text x="${x0}" y="104" class="m" font-size="12" letter-spacing="1.2">SPRINTS</text>`;
  o+=`<path d="M${x0} 150H724" class="ln"/><text x="${x0}" y="132" class="m" font-size="12" letter-spacing="1.2">${q("JALONS","MILESTONES")}</text>`;
  const M=[[q("Intentions et","Intentions &"),q("moodboards","moodboards"),2],[q("Proof of","Proof of"),"Concept",8],["Alpha","",15],[q("Bêta","Beta"),"",22],["Build",q("final","final"),28]];
  M.forEach(m=>{const x=X(m[2])+dw/2;
    o+=`<rect x="${x-6}" y="144" width="12" height="12" transform="rotate(45 ${x} 150)" class="gold"/>`;
    const an=m[2]===28?"end":"middle",tx=m[2]===28?x+8:x;
    o+=`<text x="${tx}" y="178" text-anchor="${an}" class="t" font-size="12" font-weight="500">${m[0]}</text>${m[1]?`<text x="${tx}" y="192" text-anchor="${an}" class="t" font-size="12" font-weight="500">${m[1]}</text>`:""}`;});
  o+=`<path d="M${x0} 230H724" class="axis"/>`;
  [[0,q("27/05","27 May")],[5,q("01/06","1 Jun")],[12,q("08/06","8 Jun")],[19,q("15/06","15 Jun")],[26,q("22/06","22 Jun")],[28,q("24/06","24 Jun")]].forEach(tk=>{const x=X(tk[0])+dw/2;o+=`<path d="M${x} 230v6" class="axis"/><text x="${x}" y="252" text-anchor="middle" class="m" font-size="12">${tk[1]}</text>`;});
  o+=`<text x="${x0}" y="286" class="m" font-size="12">${q("Week-ends en grisé · production du 27 mai au 24 juin 2026","Weekends shaded · production from 27 May to 24 June 2026")}</text></svg>`;
  return o;
}
};
/* Numéro de bande : chiffres romains (I, II…) affichés en 01, 02… comme le style du CV */
function bandNum(n){
  const v={I:1,V:5,X:10,L:50}; const r=String(n).toUpperCase();
  if(!/^[IVXL]+$/.test(r)) return n;
  let t=0; for(let i=0;i<r.length;i++){ const a=v[r[i]], b=v[r[i+1]]||0; t += a<b ? -a : a; }
  return String(t).padStart(2,"0");
}
/* Carrousel des équipes : une diapositive par groupe, deux colonnes (Game Design / Game Art) */
function teamsCarousel(groupes){
  const person = m => { const role = lang==="en" && m.roleEn ? m.roleEn : m.role;
    const who = m.url ? `<a href="${esc(m.url)}" target="_blank" rel="noopener" aria-label="${esc(m.nom)} – LinkedIn (${t("newTab")})">${LINKEDIN_ICON}<span class="tm-n">${esc(m.nom)}</span></a>`
                      : `<span class="tm-a"><i aria-hidden="true"></i><span class="tm-n">${esc(m.nom)}</span></span>`;   /* pas de LinkedIn : nom sans lien */
    return `<li class="${m.role==="Producer"?"me":""}">${who}<span class="tm-r">${esc(role)}</span></li>`; };
  /* Tri alphabétique par nom de famille (tout ce qui suit le prénom) ; le producer reste en tête */
  const surname = m => m.nom.split(" ").slice(1).join(" ") || m.nom;
  const sorted = list => [...list].sort((x,y)=> (y.role==="Producer")-(x.role==="Producer") || surname(x).localeCompare(surname(y),"fr",{sensitivity:"base"}) || x.nom.localeCompare(y.nom,"fr"));
  /* Le producer est affiché à part, au-dessus des deux colonnes, et n'est pas compté dans l'équipe */
  const prod = list => list.filter(m=>m.role==="Producer"), team = list => list.filter(m=>m.role!=="Producer");
  const col = (titre, list) => `<div class="tm-col"><h4>${titre}<small>${list.length}</small></h4><ul>${sorted(list).map(person).join("")}</ul></div>`;
  return `<details class="fold"><summary class="btn ghost"><span class="f-show">${q("Voir les membres des équipes","See the team members")}</span><span class="f-hide">${q("Masquer les membres des équipes","Hide the team members")}</span></summary><figure class="car teams" aria-roledescription="carrousel"><div class="car-track">${groupes.map((g,i)=>`<section class="car-s team" aria-label="${esc(g.nom)}">
      <header><span class="tm-k">${t("group")} ${g.num||i+1}</span><h3>${esc(g.nom)}</h3><p>${esc(lang==="en"?g.genreEn:g.genre)} · ${team(g.design).length+g.art.length} ${t("members")}</p></header>
      ${prod(g.design).length?`<div class="tm-col tm-prod"><ul>${prod(g.design).map(person).join("")}</ul></div>`:""}
      <div class="tm-cols">${col("Game Design",team(g.design))}${col("Game Art",team(g.art))}</div></section>`).join("")}</div>
    <div class="car-nav"><button type="button" data-car="-1" aria-label="${q("Groupe précédent","Previous group")}">‹</button><span class="car-cnt">1 / ${groupes.length}</span><button type="button" data-car="1" aria-label="${q("Groupe suivant","Next group")}">›</button></div></figure></details>`;
}
function blocks(list){
  return (list||[]).map(b=>{
    switch(b.k){
      case "t": return String(b.text).split(/\n\s*\n/).map(x=>`<p>${rich(x)}</p>`).join("");
      case "band": return `<section class="band"><div class="band-head"><span class="band-num">${esc(bandNum(b.num))}</span><h2>${esc(b.titre)}</h2></div>${b.lignes.map(l=>l.k==="deplie"?blocks([l]):`<div class="brow${l.m&&l.m.length?"":" solo"}"><div class="bt">${blocks(l.t)}</div>${l.m&&l.m.length?`<div class="bm">${blocks(l.m)}</div>`:""}</div>`).join("")}</section>`;
      case "deplie": return `<details class="fold fold-page"><summary class="btn ghost"><span class="f-show">${esc(b.voir)}</span><span class="f-hide">${esc(b.masquer)}</span></summary><div class="fold-in">${b.parties.map(l=>`<div class="brow${l.m&&l.m.length?"":" solo"}"><div class="bt">${l.titre?`<h3 class="fold-h">${esc(l.titre)}</h3>`:""}${blocks(l.t)}</div>${l.m&&l.m.length?`<div class="bm">${blocks(l.m)}</div>`:""}</div>`).join("")}</div></details>`;
      case "etapes": return `<ol class="etapes"><h3>${esc(b.titre)}</h3>${b.items.map(i=>`<li${i[2]?` class="${i[2]}"`:""}><b>${rich(i[0])}</b>${i[1]?`<span>${rich(i[1])}</span>`:""}</li>`).join("")}</ol>`;
      case "schema": return `<figure class="schema" role="img" aria-label="${esc(b.cap)}">${SCHEMAS[b.nom]()}${b.cap?`<div class="cap">${esc(b.cap)}</div>`:""}</figure>`;
      case "stats": return `<dl class="ledger">${b.items.map(i=>`<div><dt>${esc(i[1])}</dt><dd>${esc(i[0])}</dd></div>`).join("")}</dl>`;
      case "fiche": return `<div class="fiche"><h3>${esc(String(b.titre).replace(/ · /g,", "))}</h3>${b.lead?`<p class="fiche-lead">${rich(b.lead)}</p>`:""}<ul>${b.items.map(x=>`<li>${rich(x)}</li>`).join("")}</ul></div>`;
      case "src": return `<details class="fold"><summary class="btn ghost"><span class="f-show">${q("Voir les sources","See the sources")} (${b.items.length})</span><span class="f-hide">${q("Masquer les sources","Hide the sources")}</span></summary><ol class="src">${b.items.map(i=>`<li><a href="${esc(i[1])}" target="_blank" rel="noopener">${esc(i[0])}</a></li>`).join("")}</ol></details>`;
      case "tbl": return `<table class="tbl${b.plain?" plain":""}"><caption>${esc(b.titre)}</caption><thead><tr>${b.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r=>typeof r==="string"?`<tr class="grp"><td colspan="${b.cols.length}">${esc(r)}</td></tr>`:`<tr>${r.map((c,i)=>`<td${(!b.plain&&i===2)?` class="${/^\+/.test(c)?"pos":"neg"}"`:""}>${b.plain&&i===0?`<b>${esc(c)}</b>`:esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      case "img": return `<figure${b.cls?` class="${b.cls}"`:""}>${b.src?`<div class="zf" data-zoom tabindex="0" role="button" aria-label="${t("zoom")}"><img loading="lazy" decoding="async" src="${esc(b.src)}"${srcset(b.src, /pano/.test(b.cls))} alt="${esc(b.cap)}">${LENS}</div>`:`<div class="ph">${t("imgToAdd")}</div>`}${b.cap?`<figcaption>${esc(b.cap)}</figcaption>`:""}</figure>`;
      case "teams": return teamsCarousel(b.groupes);
      case "videos": return `<div class="vids">${b.items.map(([src,nom,poster])=>`<figure><video src="${esc(src)}" poster="${esc(poster)}" controls preload="none" playsinline></video><figcaption>${esc(nom)}</figcaption></figure>`).join("")}</div>`;
      case "keyart": return keyart(b.items);
      case "car": return `<figure class="car${b.cls?" "+b.cls:""}"><div class="car-track">${b.items.map(x=>`<div class="car-s"><div class="zf" data-zoom tabindex="0" role="button" aria-label="${t("zoom")}"><img loading="lazy" decoding="async" src="${esc(x[0])}"${srcset(x[0], b.cls==="pano")} alt="${esc(x[1])}">${LENS}</div><figcaption>${esc(x[1])}</figcaption></div>`).join("")}</div><div class="car-nav"><button type="button" data-car="-1" aria-label="${q("Précédent","Previous")}">‹</button><span class="car-cnt">1 / ${b.items.length}</span><button type="button" data-car="1" aria-label="${q("Suivant","Next")}">›</button></div></figure>`;
      case "q": return `<blockquote>${esc(b.text)}${b.by?`<cite>${esc(b.by)}</cite>`:""}</blockquote>`;
      case "a": return /^https?:\/\//.test(b.url)?`<p><a class="btn ghost" href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.label)}</a></p>`:"";
      default: return "";
    }}).join("");
}

/* « En bref » (contexte, rôle, résultat) et « Mon rôle et mes décisions » */
function brief(p){
  const r = p.resume || {};
  const rows = [["ctx",r.contexte],["myRole",r.role],["result",r.resultat]].filter(x=>x[1]);
  const a = rows.length ? `<section class="tldr"><h2>${t("brief")}</h2><dl>${rows.map(([k,v])=>`<dt>${t(k)}</dt><dd>${rich(v)}</dd>`).join("")}</dl></section>` : "";
  const d = p.decisions && p.decisions.length ? `<section class="decide"><h2>${t("decisions")}</h2><ul>${p.decisions.map(x=>`<li>${rich(x)}</li>`).join("")}</ul></section>` : "";
  return a||d ? `<div class="brief${a&&d?" two":""}">${a}${d}</div>` : "";
}
/* Encart d'ouverture : les infos du projet et un court texte de présentation, sur un même fond */
function recap(p){
  const facts = Object.entries(p.infos||{}).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(String(v).replace(/ · /g,", "))}</dd></div>`).join("");
  const txt = [].concat(p.apercu).map(x=>`<p>${rich(x)}</p>`).join("");
  return `<section class="recap">${facts?`<dl class="facts">${facts}</dl>`:""}<div class="recap-txt">${txt}</div></section>`;
}
/* Key arts des jeux en carrousel, avec le one-liner de chaque jeu sous l'image */
function keyart(list){   /* les jeux de la production : pitch en clair, key art en léger décor d'arrière-plan */
  return `<div class="ka n${list.length}">${list.map(k=>`<div class="ka-i"><img class="ka-bg" loading="lazy" decoding="async" src="${esc(k[0])}"${srcset(k[0])} alt=""><b>${esc(k[1])}</b><p>${esc(k[2])}</p></div>`).join("")}</div>`;
}
/* Bandeau vidéo : montage muet en boucle, avec un bouton pause ; version légère (srcM) sur téléphone ; pas de lecture automatique si le visiteur limite les animations */
const PLAY_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;
const PAUSE_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>`;
function videoBanner(p){
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const noms = (p.bandeau||[]).map(b=>b[1]).join(", ");
  return `<div class="bandeau bandeau-video"><video src="${esc(p.video.srcM&&matchMedia("(max-width: 760px)").matches?p.video.srcM:p.video.src)}" poster="${esc(p.video.poster)}" muted loop playsinline preload="metadata"${still?"":" autoplay"} aria-label="${q("Montage de gameplay","Gameplay montage")}${noms?" : "+esc(noms):""}"></video>${noms?`<span class="bv-cap">${esc(noms)}</span>`:""}<button type="button" class="bv-btn" data-vtoggle aria-label="${still?q("Lire la vidéo","Play the video"):q("Mettre la vidéo en pause","Pause the video")}">${still?PLAY_ICON:PAUSE_ICON}</button></div>`;
}
/* Titre de page : la catégorie, ou la date d'un titre « Nom – Mois année », passe en surtitre */
function headTitle(p){
  const m = !p.cat && p.title.match(/^(.+?)\s+–\s+(\S.*\d{4})$/);
  const [sur, ti] = p.cat ? [p.cat, p.title] : m ? [m[2], m[1]] : ["", p.title];
  return `${sur?`<small class="h-cat">${esc(sur)}</small>`:""}${esc(ti)}`;
}
function detail(sec, p, prev, next){
  const infos = Object.entries(p.infos||{}).map(([k,v])=>`<li><span>${esc(k)}</span>${esc(v)}</li>`).join("");
  const link = (q,cls,lab) => q ? `<a class="${cls}" data-go="#/${sec.key}/${q.id}" role="link" tabindex="0"><small>${lab}</small><b>${esc(q.title)}</b></a>` : "";
  const side = (q,cls,ch,lab) => q ? `<a class="side ${cls}" data-go="#/${sec.key}/${q.id}" role="link" tabindex="0" aria-label="${lab} : ${esc(q.title)}" title="${esc(q.title)}">${ch}</a>` : "";
  return `<article class="project${p.large?" large":""}"><header class="p-top"><a class="back" data-go="${sec.route}" role="link" tabindex="0">‹ ${sec.label}</a><h1>${headTitle(p)}</h1><p class="lead">${esc(p.desc)}</p>
    ${p.apercu ? recap(p) : `${infos?`<ul class="meta">${infos}</ul>`:""}${brief(p)}`}</header>${p.video?videoBanner(p):p.bandeau?`<div class="bandeau n${p.bandeau.length}">${p.bandeau.map(([src,nom])=>`<figure><img src="${esc(src)}"${srcset(src)} alt="${esc(nom)}"><figcaption>${esc(nom)}</figcaption></figure>`).join("")}</div>`:""}
    ${p.large&&(!p.img||p.nocover)?"":`<div class="cover">${img(p.img,p.title,p.title[0])}</div>`}
    <div class="prose">${blocks(p.contenu)}</div></article>
  <div class="p-end"><nav class="pn" aria-label="${t("others")}">${link(prev,"prev","‹ "+t("prev"))}${link(next,"next",t("next")+" ›")}</nav>
  <div class="foot-actions noprint">
    <a class="btn ghost" data-go="${sec.route}" role="link" tabindex="0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>${t("backCat")} ${sec.label}</a>
    <button type="button" class="btn" data-top="1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>${t("toTop")}</button>
  </div></div>
  ${side(prev,"prev","‹",t("prev"))}${side(next,"next","›",t("next"))}`;
}

function legalText(s){   /* **gras** et [libellé](https://...) */
  return esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(((?:https?:|mailto:)[^)\s]+)\)/g,(m,l,u)=>`<a href="${u}"${u.startsWith("mailto:")?"":' target="_blank" rel="noopener"'}>${l}</a>`);
}
function mentions(){
  const L = lang==="en" ? LEGAL_EN : LEGAL_FR;
  return `<article class="legal-page"><h1>${t("legalPage")}</h1>
    ${L.map(([h,ps])=>`<section><h2>${esc(h)}</h2>${ps.map(p=>`<p>${legalText(p)}</p>`).join("")}</section>`).join("")}
    <p class="legal-date">${t("updated")} ${esc(LEGAL_UPDATED[lang])}</p></article>`;
}
/* Icônes de la page Infos (trait simple, couleur du texte courant) */
const ICONES = {
  planning:'<path d="M4 6h16M4 12h10M4 18h6"/><path d="M17 15l2 2 3-4"/>',
  design:'<path d="M12 3l7 7-7 11-7-11z"/><circle cx="12" cy="10" r="2"/>',
  analyse:'<path d="M4 20V4M4 20h16"/><path d="M8 16l4-5 3 3 5-7"/>',
  equipe:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 5.5 2 5.5 5"/>',
  outils:'<path d="M14.5 5.5a4 4 0 0 0 4.9 5L21 12l-9 9-3-3 9-9-1.5-1.6a4 4 0 0 1-1-1.9z"/><path d="M3 21l6-6"/>',
  langues:'<path d="M4 5h11v8H9l-4 3v-3H4z"/><path d="M15 9h5v8h-1v3l-3-3h-5v-4"/>',
  diplome:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
  narration:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h4z"/>',
  strategie:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  lecture:'<path d="M6 3h11a1 1 0 0 1 1 1v17l-6-3-6 3V4a1 1 0 0 1 1-1z"/>',
  ecriture:'<path d="M4 20l4-1L19 8a2.1 2.1 0 0 0-3-3L5 16z"/><path d="M14 7l3 3M4 20h16"/>',
  loisirs:'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 2v20M3 7l9 5 9-5M3 17l9-5 9 5"/>'
};
const icone = k => `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[k]||""}</svg>`;
const IC_DL=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>`, IC_EYE=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`, IC_PRINT=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/></svg>`;
function infos(){
  const I = lang==="en" ? INFOS_EN : INFOS_FR;
  const dl = CV_VISUAL.pdf ? `<a class="btn cv-dl" href="${esc(CV_VISUAL.pdf)}" download="${esc(CV_VISUAL.filename||"MERLE_Thibault_CV_PROD.pdf")}">${IC_DL}${t("cvDl")}</a>` : "";
  const dlNb = CV_VISUAL.pdfNB ? `<a class="cv-alt" href="${esc(CV_VISUAL.pdfNB)}" download="${esc(CV_VISUAL.filenameNB||"MERLE_Thibault_CV_PROD_imprimable.pdf")}">${IC_PRINT}<span>${t("cvDlNb")}</span></a>` : "";
  const view = CV_VISUAL.image ? `<button type="button" class="cv-thumb noprint" data-zoom data-doc><img src="${esc(CV_VISUAL.vignette||CV_VISUAL.image)}" data-full="${esc(CV_VISUAL.image)}" alt="${t("cvAlt")} ${esc(SITE.prenom)} ${esc(SITE.nom)}"><span>${IC_EYE}${t("cvView")}</span></button>` : "";
  const blocs = list => `<div class="skills">${list.map(b=>`<section class="skill">${b.icone?`<div class="sk-ic">${icone(b.icone)}</div>`:""}<h3>${esc(b.titre)}</h3><ul>${b.items.map(x=>`<li>${preuve(x)}</li>`).join("")}</ul></section>`).join("")}</div>`;
  return `<div class="infos-page"><header class="hero infos-top"><h1>${esc(I.titre||t("infos"))}</h1><p class="lead">${esc(I.intro)}</p>
  <p class="cv-actions cta noprint">${dl}${dlNb}</p>${view}</header>
  <section class="sk-group"><h2>${esc(I.competencesTitre)}</h2>${blocs(I.competences)}</section>
  ${I.outils?`<section class="sk-group sk-tools"><h2>${esc(I.outilsTitre)}</h2>${I.outilsIntro?`<p class="sk-intro">${esc(I.outilsIntro)}</p>`:""}<div class="tools">${I.outils.map(g=>`<section class="tool-grp"><h3>${g.icone?`<span class="sk-ic">${icone(g.icone)}</span>`:""}${esc(g.titre)}</h3><ul class="chips">${g.items.map(x=>{const [n,l]=x.split("|");return `<li>${l?`<img src="${esc(l)}" alt="" width="18" height="18">`:""}${esc(n)}</li>`}).join("")}</ul></section>`).join("")}</div></section>`:""}
  <section class="sk-group"><h2>${esc(I.autresTitre)}</h2>${blocs(I.autres)}</section>
  ${I.loisirs||I.loisirsTexte?`<section class="sk-group sk-wide"><h2>${esc(I.loisirsTitre)}</h2>${I.loisirsTexte?`<p class="sk-texte">${esc(I.loisirsTexte)}</p>`:""}${I.loisirs?blocs(I.loisirs):""}</section>`:""}</div>`;
}


/* Apparition au défilement : chaque bloc monte en fondu, décalé de ses voisins entrés en même temps */
const RV="#view .intro>*,#view .cta,#view .list-head>*,#view .card,#view .project>h1,#view .project>.lead,#view .cover,#view .band-head,#view .bt,#view .bm,#view .pn";
let rvIO=null;
function reveal(){
  if(rvIO) rvIO.disconnect();
  if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches) return;   /* sans observateur, rien n'est masqué */
  rvIO=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{
    const el=e.target; rvIO.unobserve(el);
    el.style.setProperty("--d",Math.min(i,6)*80+"ms"); el.classList.add("in");
    el.addEventListener("transitionend",function f(ev){if(ev.target!==el||ev.propertyName!=="transform")return;el.removeEventListener("transitionend",f);el.classList.remove("rv","in");el.style.removeProperty("--d");});   /* rend la main aux effets de survol */
  }),{rootMargin:"0px 0px -6% 0px"});
  document.querySelectorAll(RV).forEach(el=>{el.classList.add("rv");rvIO.observe(el);});
}
const LB=$("#lb");
let lbFrom=null;
function openLB(f){lbFrom=f;const im=f.querySelector("img");LB.querySelector("img").src=im.dataset.full||im.src;LB.querySelector("p").textContent=im.alt||"";LB.classList.toggle("doc",f.hasAttribute("data-doc"));LB.scrollTop=0;LB.classList.add("on");LB.querySelector("button").focus();}
function closeLB(){LB.classList.remove("on");if(lbFrom){lbFrom.focus({preventScroll:true});lbFrom=null;}}
document.addEventListener("click",e=>{const f=e.target.closest("[data-zoom]");if(f){openLB(f);return;}if(LB.classList.contains("on"))closeLB();});
document.addEventListener("click",e=>{const b=e.target.closest("[data-car]");if(!b)return;const tr=b.closest(".car").querySelector(".car-track"),n=tr.children.length,st=n>1?tr.children[1].offsetLeft-tr.children[0].offsetLeft:1;let i=(Math.round(tr.scrollLeft/st)+ +b.dataset.car+n)%n;tr.scrollTo({left:i*st,behavior:"smooth"});});
document.addEventListener("scroll",e=>{const tr=e.target;if(!tr.classList||!tr.classList.contains("car-track"))return;const n=tr.children.length,st=n>1?tr.children[1].offsetLeft-tr.children[0].offsetLeft:1;tr.parentNode.querySelector(".car-cnt").textContent=(Math.min(n-1,Math.round(tr.scrollLeft/st))+1)+" / "+n;},true);
document.addEventListener("keydown",e=>{
  if(LB.classList.contains("on")){if(e.key==="Escape")closeLB();e.stopImmediatePropagation();return;}
  if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("[data-zoom]")){e.preventDefault();openLB(e.target);}
},true);

let curNav = null, navDir = 0, vidIO = [];
let cur = location.hash || "#/";   /* page courante, gardée en mémoire : marche même dans un aperçu isolé */

function render(still){
  const h = cur, [ , k0, id] = h.split("/"), key = k0 === "exo" ? "perso" : k0;  /* anciens liens #/exo/… */
  let html, active = h; curNav = null;
  const sec = SECTIONS.find(s => s.key === key);
  if(sec && id){
    const list = PROJECTS[key].filter(x => !x.wip), i = list.findIndex(x => x.id === id);
    if(i > -1){
      const p = list[i], prev = list[i-1], next = list[i+1];
      html = detail(sec, p, prev, next); active = sec.route;
      curNav = {prev: prev && `#/${key}/${prev.id}`, next: next && `#/${key}/${next.id}`};
      document.title = `${p.title} – ${SITE.prenom} ${SITE.nom}`;
    }
  }
  if(!html){
    if(sec){ html = listing(sec); active = sec.route; }
    else if(key === "infos"){ html = infos(); active = "#/infos"; }
    else if(key === "mentions"){ html = mentions(); active = "#/mentions"; }
    else { html = home(); active = "#/"; }
    const page = sec ? sec.label : key === "infos" ? t("infos") : key === "mentions" ? t("legalPage") : "";
    document.title = page ? `${page} – ${SITE.prenom} ${SITE.nom}` : `${SITE.prenom} ${SITE.nom} – ${SITE.titre}`;
  }
  chrome(active);
  document.body.classList.toggle("page-detail", !!curNav);
  const v = $("#view"); v.innerHTML = html;
  document.querySelectorAll("a[data-go]").forEach(a=>a.setAttribute("href",a.dataset.go));   /* vraie adresse : Ctrl+clic, clic molette et « copier le lien » marchent */
  v.querySelectorAll("video[autoplay]").forEach(x=>{ x.muted = true; x.play().catch(()=>{}); });   /* lecture automatique fiable une fois insérée */
  vidIO.forEach(o=>o.disconnect());   /* l'ancienne page est partie : on libère ses observateurs */
  vidIO = [...v.querySelectorAll("video[data-lazy]")].map(x=>{ const o = new IntersectionObserver(([en])=>{   /* montage de l'accueil : chargé et lu seulement à l'écran */
    if(en.isIntersecting){ if(!x.dataset.manual){ x.muted = true; x.play().catch(()=>{}); } } else if(!x.paused) x.pause(); }); o.observe(x); return o; });
  if(navDir && !matchMedia("(prefers-reduced-motion:reduce)").matches)
    v.animate([{opacity:0,transform:`translateX(${navDir*48}px)`},{opacity:1,transform:"none"}],{duration:280,easing:"ease-out"});
  navDir = 0;
  if(still){ if(rvIO) rvIO.disconnect(); } else reveal();   /* thème ou langue : pas de nouvelle entrée en scène */
}

/* Passer d'un projet à l'autre : flèches du clavier, défilement horizontal
   (pavé tactile, souris latérale) et glissement du doigt sur mobile. */
let lock = 0;
function go(dir){
  const t = curNav && (dir > 0 ? curNav.next : curNav.prev);
  if(!t || Date.now() - lock < 700) return;
  lock = Date.now(); navDir = dir; goTo(t);
}
addEventListener("keydown", e => {
  if(e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if(e.key === "ArrowRight") go(1); else if(e.key === "ArrowLeft") go(-1);
});
addEventListener("wheel", e => {
  if(Math.abs(e.deltaX) > 40 && Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.5) go(e.deltaX > 0 ? 1 : -1);
}, {passive:true});
let tx = 0, ty = 0;
addEventListener("touchstart", e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, {passive:true});
addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  if(Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy) * 2) go(dx < 0 ? 1 : -1);
}, {passive:true});
/* Après un changement de page, le focus va au titre : le lecteur d'écran annonce la nouvelle page */
function pageFocus(){const h=$("#view h1");if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true});}}
function goTo(h){
  if(h === cur) return;
  cur = h;
  try{ history.pushState(null, "", h); }catch(e){}   /* met à jour l'adresse quand c'est permis */
  render(); scrollTo(0,0); pageFocus();
}
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("[data-go]");
  if(!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;   /* nouvel onglet : le navigateur suit le href */
  e.preventDefault(); goTo(a.getAttribute("data-go"));
});
document.addEventListener("keydown", e => {
  if(e.key !== "Enter" && e.key !== " ") return;
  const a = e.target.closest && e.target.closest("[data-go]");
  if(a){ e.preventDefault(); goTo(a.getAttribute("data-go")); }
});
document.addEventListener("click", e => { if(e.target.closest && e.target.closest(".skip")){ e.preventDefault(); pageFocus(); } });
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-lang]");
  if(!b) return;
  e.stopPropagation(); setLang(b.getAttribute("data-lang")); render(1);
});
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-theme-toggle]");
  if(!b) return;
  e.stopPropagation();
  themeChoisi = isDark() ? "light" : "dark"; poseTheme();
  try{ localStorage.setItem("theme", themeChoisi); }catch(err){}
});
addEventListener("popstate", () => { cur = location.hash || "#/"; render(); scrollTo(0,0); pageFocus(); });
addEventListener("hashchange", () => { const h = location.hash || "#/"; if(h !== cur){ cur = h; render(); scrollTo(0,0); pageFocus(); } });
render();
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-vtoggle]");if(!b)return;const vid=b.parentNode.querySelector("video");vid.dataset.manual=vid.paused?"":"1";
  if(vid.paused){vid.play().catch(()=>{});b.innerHTML=PAUSE_ICON;b.setAttribute("aria-label",q("Mettre la vidéo en pause","Pause the video"));}
  else{vid.pause();b.innerHTML=PLAY_ICON;b.setAttribute("aria-label",q("Lire la vidéo","Play the video"));}});
document.addEventListener("timeupdate",e=>{const v=e.target;if(!v.dataset||!v.dataset.seg)return;   /* légende de la vitrine : le jeu à l'écran */
  const i=Math.min(VITRINE.jeux.length-1,Math.floor(v.currentTime/v.dataset.seg)), cap=v.parentNode.querySelector(".bv-cap");
  if(cap.dataset.i!=i){cap.dataset.i=i;cap.innerHTML=vitrineCap(i);}},true);
document.addEventListener("toggle",e=>{if(e.target.tagName==="DETAILS"&&!e.target.open)e.target.querySelectorAll("video").forEach(v=>v.pause());},true);
document.addEventListener("click",e=>{if(e.target.closest("[data-top]")){const r=matchMedia("(prefers-reduced-motion:reduce)").matches;window.scrollTo({top:0,behavior:r?"auto":"smooth"});}});

/* Barre de progression de lecture (pages projet), comme un sprint qui se remplit */
const PROG=document.body.appendChild(Object.assign(document.createElement("div"),{id:"prog"}));
addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;PROG.style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`;},{passive:true});
