"use strict";
const fs=require("fs"),path=require("path");
const dir=__dirname;
let pass=0,fail=0;const failures=[];
function ok(cond,name){if(cond){pass++;}else{fail++;failures.push(name);console.log("FAIL: "+name);}}
function has(text,needle,name){ok(text.includes(needle),name+" — missing: "+needle);}

const expected=["index.html","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js","icon.webp"];
const files=fs.readdirSync(dir).sort();
ok(files.length===9,"exactly 9 files");
expected.forEach(f=>ok(files.includes(f),"file exists: "+f));
expected.forEach(f=>ok(fs.statSync(path.join(dir,f)).size>50,"file non-trivial: "+f));

const html=fs.readFileSync(path.join(dir,"index.html"),"utf8");
const readme=fs.readFileSync(path.join(dir,"README.md"),"utf8");
const license=fs.readFileSync(path.join(dir,"LICENSE"),"utf8");
const owners=fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8");
const contrib=fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8");
const branch=fs.readFileSync(path.join(dir,"BRANCH-PROTECTION.md"),"utf8");
const conduct=fs.readFileSync(path.join(dir,"CODE_OF_CONDUCT.md"),"utf8");

// Identity, price, honesty
["Xgo Satellite Health Monitor","v1000.0","A$20/month","Simulated telemetry only","No real satellite connection","no prediction claim","Offline / local only","Joel Garland","All Rights Reserved"].forEach(s=>has(html,s,"html identity/honesty"));
["v1000.0","A$20/month","Simulated telemetry only","no prediction claim","node test.js"].forEach(s=>has(readme,s,"readme"));
has(license,"All Rights Reserved","license");has(license,"Joel Garland / Xgo","license owner");
has(owners,"@moelzy","codeowners");has(owners,"moelzy","codeowners name");
["Ask first","pull request only","moelzy merges","offline"].forEach(s=>has(contrib,s,"contributing"));
["pull request","moelzy merges","force pushes"].forEach(s=>has(branch,s,"branch protection"));
["respect","simulated telemetry only","moelzy"].forEach(s=>has(conduct,s,"code of conduct"));

// Offline: no external anything in the app
const ext="htt"+"p";
ok(!html.includes(ext+"://")&&!html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""').includes(ext+"s://"),"no external URLs except Stripe/PayPal subscription links");
ok(!/<script[^>]+src=/i.test(html),"no external scripts");
ok(!/<link(?![^>]*rel="(?:icon|apple-touch-icon)")[^>]+href=/i.test(html),"no link tags");
ok(!/<img[^>]+src="https?:/i.test(html),"no images");
ok(!/@import/i.test(html),"no css import");
const css=(html.match(/<style>([\s\S]*?)<\/style>/)||["",""])[1];
ok(!/url\s*\(/i.test(css),"no css url()");
ok(!/fetch\s*\(/.test(html),"no fetch");
ok(!/XMLHttpRequest/.test(html),"no XHR");
ok(!/WebSocket/.test(html),"no websocket");
ok(!/sendBeacon/.test(html),"no beacon");

// Structure: rail, sections, phone-first
has(html,'class="rail"',"left icon rail");
has(html,"overflow-y:auto","rail scrolls");
has(html,"grid-template-columns:58px","rail column layout");
has(html,'name="viewport"',"viewport meta");
has(html,"100dvh","full-height rail");
["overview","fleet","gauges","anomaly","alerts","history","export","help"].forEach(v=>{
  has(html,`data-view="${v}"`,"rail button "+v);
  has(html,`id="sec-${v}"`,"section "+v);
});
has(html,"scrollIntoView","rail navigation works");
has(html,"@media(min-width:700px)","responsive breakpoint");

// Fleet
["XGO-LEO-01","XGO-LEO-02","XGO-POLAR-03","XGO-GEO-04","XGO-MEO-05","XGO-CUBE-06"].forEach(s=>has(html,s,"satellite "+s));
["Low Earth orbit","Polar orbit","Geostationary orbit","Medium Earth orbit","CubeSat"].forEach(s=>has(html,s,"orbit "+s));
["fleetSearch","sortSelect","fleetList","fleetStatus"].forEach(id=>has(html,`id="${id}"`,"fleet control "+id));
has(html,'addEventListener("input",renderFleet)',"search wired");
has(html,'addEventListener("change",renderFleet)',"sort wired");
has(html,"data-sat","satellite select buttons");

// Gauges + health
["Battery","Temperature","Signal","Fuel"].forEach(s=>has(html,s,"gauge "+s));
["valBattery","valTemp","valSignal","valFuel","fillBattery","fillTemp","fillSignal","fillFuel","healthScore","healthLabel","selectedName","selectedMeta"].forEach(id=>has(html,`id="${id}"`,"gauge id "+id));
has(html,"function health(","health function");
has(html,"battery*.30","health battery weight");has(html,"signal*.25","health signal weight");has(html,"fuel*.20","health fuel weight");
["Healthy","Watch","Degraded","Critical"].forEach(s=>has(html,s,"health label "+s));
has(html,'id="threshInput"',"threshold slider");has(html,'id="threshOut"',"threshold output");

// Controls: every button wired
["btnTick","btnAuto","btnReset","btnExport","btnCopy","btnClearAlerts","btnClearLog","btnDemo"].forEach(id=>{
  has(html,`id="${id}"`,"button "+id);
  has(html,`$("`+id+`").addEventListener("click"`,"button wired "+id);
});
["battery","thermal","signal","fuel","flare","recover"].forEach(a=>has(html,`data-anomaly="${a}"`,"anomaly button "+a));
has(html,"function inject(","inject function");has(html,"function simulateTick(","tick function");
has(html,"function resetSim(","reset function");has(html,"setInterval(simulateTick,1200)","auto run interval");
has(html,"clearInterval(autoTimer)","auto run stops");
has(html,"Solar flare","solar flare copy");has(html,"Recover / clear fault","recover copy");
has(html,'id="anomalyStatus"',"anomaly status");

// Alerts, log, stats
["alertsList","logBox","tickCount","fleetAvg","alertCount","anomalyCount"].forEach(id=>has(html,`id="${id}"`,"alerts/stat id "+id));
has(html,"function addAlert(","addAlert");has(html,"battery low","battery alert");
has(html,"temperature high","temp alert");has(html,"signal weak","signal alert");has(html,"fuel low","fuel alert");
has(html,"below threshold","threshold alert");

// History
["historyBars","historyCanvas","historySummary"].forEach(id=>has(html,`id="${id}"`,"history id "+id));
has(html,"function renderHistory(","renderHistory");has(html,"getContext","canvas chart drawn");
has(html,"history.slice(-40)","history capped");

// Export
["exportBox","exportStatus"].forEach(id=>has(html,`id="${id}"`,"export id "+id));
has(html,"function exportData(","exportData");has(html,"JSON.stringify(exportData(),null,2)","JSON stringify");
has(html,"xgo-satellite-health-monitor.json","download filename");
has(html,"navigator.clipboard.writeText","copy to clipboard");
has(html,"simulated:true","export marks simulated");

// Safety of rendering / ids unique
const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
ok(new Set(ids).size===ids.length,"all ids unique ("+ids.length+" ids)");
ok(ids.length>=30,"at least 30 ids");
const buttons=(html.match(/<button/g)||[]).length;
ok(buttons>=20,"at least 20 buttons ("+buttons+")");
ok(html.trimEnd().endsWith("</html>"),"html closes");
has(html,'"use strict"',"strict mode");
has(html,"resetSim();","initialises on load");

// Logic sanity (mirror of health weights)
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const health=s=>Math.round(clamp(s.battery*.30+clamp(100-Math.abs(s.temp-22)*3.2,0,100)*.25+s.signal*.25+s.fuel*.20,0,100));
ok(health({battery:100,temp:22,signal:100,fuel:100})===100,"perfect health = 100");
ok(health({battery:0,temp:70,signal:0,fuel:0})<10,"dead satellite health near 0");
ok(health({battery:88,temp:21,signal:92,fuel:76})>80,"LEO-01 starts healthy");
ok(health({battery:59,temp:34,signal:69,fuel:44})<health({battery:88,temp:21,signal:92,fuel:76}),"CubeSat weaker than LEO-01");

/* --- 3D pop-out icon rail buttons --- */
has(html, '3D pop-out icon rail buttons', "3D rail marker");
has(html, 'perspective:520px', "3D rail perspective");
has(html, 'transform-style:preserve-3d', "3D rail preserve-3d");
has(html, '@keyframes railPopIn', "3D rail pop-in animation");
has(html, '@media(hover:hover) and (pointer:fine)', "3D rail hover only on fine pointers");
has(html, '.rail button:active', "3D rail press animation");
has(html, '.rail button.on,.rail button.active', "3D rail selected pop");
has(html, 'touch-action:manipulation', "3D rail phone tap");
has(html, '@media(prefers-reduced-motion:reduce){.rail button', "3D rail reduced motion");


/* --- Animated realistic 3D hero (spec v1000.0) --- */
has(html,'id="heroCanvas"',"hero canvas present");
has(html,'class="hero3d"',"hero figure present");
has(html,"Stylised simulation","hero labelled stylised simulation");
has(html,"requestAnimationFrame","hero animated with rAF");
has(html,"now-last<33","hero fps capped ~30");
has(html,"Math.min(window.devicePixelRatio||1,1.5)","hero DPR capped");
has(html,"visibilitychange","hero pauses when hidden");
has(html,"IntersectionObserver","hero pauses off-screen");
has(html,'matchMedia("(prefers-reduced-motion: reduce)")',"hero reduced-motion checked");
has(html,"reduced-motion: static visual remains","hero static frame under reduced motion");
has(html,"@media(prefers-reduced-motion:reduce){.hero3d","hero reduced-motion CSS");
has(html,"min-height:52px","rail tap targets >=48px on phone");
ok(!/<img[^>]+src="https?:/i.test(html),"hero uses no external images");
has(html,"SIM FLEET","hero fleet telemetry visual");
has(html,"Not real tracking","hero honest limit caption");
ok((html.match(/class="ic"/g)||[]).length>=9,"rail icons wrapped for 3D depth");

/* --- Hero zoom: pinch / wheel / buttons / drag pan / reset --- */
has(html,'class="heroControls"',"hero zoom controls present");
["in","out","reset"].forEach(z=>has(html,'data-zoom="'+z+'"',"zoom button "+z));
["Zoom in","Zoom out","Reset view"].forEach(s=>has(html,'aria-label="'+s+'"',"zoom aria "+s));
has(html,"touch-action:none","hero touch-action none for pinch/drag");
has(html,'addEventListener("wheel"',"hero mouse wheel zoom");
has(html,"{passive:false}","hero wheel preventDefault");
has(html,'addEventListener("pointerdown"',"hero pointerdown");
has(html,'addEventListener("pointermove"',"hero pointermove drag/pinch");
has(html,'addEventListener("pointerup"',"hero pointerup");
has(html,"pinch zoom","hero pinch zoom");
has(html,"drag pan","hero drag pan");
has(html,"function zoomAt(","hero zoomAt point zoom");
has(html,"function resetView(","hero reset view");
has(html,"function clampPan(","hero pan clamped");
has(html,"view.s+=(target.s-view.s)","hero smooth zoom transform lerp");
has(html,"Math.min(4,target.s*factor)","hero zoom max 4x clamped");
has(html,"Pinch, scroll or use","hero zoom hint in caption");

/* spacey cosmic icon buttons */
has(html,"Spacey cosmic icon buttons","spacey: Spacey cosmic icon buttons");
has(html,"nebula","spacey: nebula");
has(html,"orbit ring","spacey: orbit ring");
has(html,"starTwinkle","spacey: starTwinkle");
has(html,"orbitRing","spacey: orbitRing");
has(html,"radial-gradient(1.5px","spacey: radial-gradient(1.5px");

/* readable font pass */
has(html,"Readable font pass","font: Readable font pass");
has(html,"font-size:15.5px","font: font-size:15.5px");
has(html,"line-height:1.55","font: line-height:1.55");
has(html,"letter-spacing:.015em","font: letter-spacing:.015em");
has(html,"font-size:11.5px","font: font-size:11.5px");
has(html,"font-weight:500","font: font-weight:500");
has(html,"font-size:15px","font: font-size:15px");
has(html,"color:#f8fbff","font: color:#f8fbff");
has(html,"font-weight:700","font: font-weight:700");
console.log(`\nXgo Satellite Health Monitor v1000.0 — ${pass} passed, ${fail} failed, ${pass+fail} total`);
if(fail){console.log("Failures:\n- "+failures.join("\n- "));process.exit(1);}

/* Xgo style + picture guide */
;(()=>{const _h=require("fs").readFileSync(__dirname+"/index.html","utf8");const _ok=(c,m)=>{if(!c){console.error("FAIL style: "+m);process.exitCode=1;throw new Error(m);}};
_ok(_h.includes("xgo-watermark"),"watermark");_ok(_h.includes("data:image/webp;base64,"),"embedded icon");_ok(_h.includes("xgo-diagram"),"diagram");_ok(_h.includes("How it works — picture guide"),"picture guide");_ok(_h.includes("Pick satellite")&&_h.includes("Review alerts"),"diagram steps");_ok(_h.includes("font-size:15.5px"),"smaller clearer font");})();
console.log("All checks passed.");
