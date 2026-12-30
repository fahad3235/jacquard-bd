/* Jacquard BD headless-Chromium smoke — node tests/smoke.mjs (run from repo root) */
import { spawn } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright")).find((d) => d.startsWith("chromium_headless_shell"));
const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
const url = "file://" + path.resolve("index.html"); let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };
for (const width of [1280, 390]) {
  const port = width === 1280 ? 9993 : 9994;
  const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets; for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl); await new Promise((r) => ws.onopen = r);
    let id = 0; const pending = new Map(), errors = [], net = [];
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
      if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url); };
    const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url }); await new Promise((r) => setTimeout(r, 700));
    const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); return r.result?.result?.value; };
    await ev(`localStorage.clear();location.reload()`); await new Promise((r) => setTimeout(r, 500));
    check(`${width} title`, await ev(`document.title.includes("Jacquard BD")`));
    check(`${width} 5 tabs`, await ev(`document.querySelectorAll("#tabs button").length===5`));
    check(`${width} 8 fact cards`, await ev(`document.querySelectorAll("#facts .card").length===8`));
    check(`${width} 24000 cards fact shown`, await ev(`document.getElementById("facts").textContent.includes("24,000")`));
    check(`${width} no overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    await ev(`document.querySelector('[data-tab="types"]').click()`);
    check(`${width} types 8 cards`, await ev(`document.querySelectorAll("#types .card").length===8`));
    await ev(`document.getElementById("typeSearch").value="tapestry";document.getElementById("typeSearch").dispatchEvent(new Event("input"))`);
    check(`${width} search filters to 1`, await ev(`document.querySelectorAll("#types .card").length===1`));
    await ev(`document.getElementById("typeSearch").value="";document.getElementById("typeSearch").dispatchEvent(new Event("input"));document.getElementById("categoryFilter").value="classic";document.getElementById("categoryFilter").dispatchEvent(new Event("change"))`);
    check(`${width} category filter classic=3`, await ev(`document.querySelectorAll("#types .card").length===3`));
    await ev(`document.querySelector('[data-fav="damask"]').click()`);
    check(`${width} favourite persisted`, await ev(`JSON.parse(localStorage.getItem("jacquard-favs")).includes("damask") && document.querySelector('[data-fav="damask"]').textContent==="★"`));
    await ev(`document.querySelector('[data-tab="tools"]').click();document.getElementById("calcNeed").click()`);
    check(`${width} estimator 2.75 metres`, await ev(`document.getElementById("needOut").textContent.includes("2.75")`));
    await ev(`document.getElementById("repeatCm").value="20";document.getElementById("calcNeed").click()`);
    check(`${width} repeat allowance 2.95`, await ev(`document.getElementById("needOut").textContent.includes("2.95")`));
    await ev(`document.getElementById("signWoven").value="yes";document.getElementById("signSmall").value="no";document.getElementById("calcIdentify").click()`);
    check(`${width} identify woven jacquard`, await ev(`document.getElementById("identifyOut").textContent.includes("Likely woven jacquard")`));
    await ev(`document.getElementById("signKnit").value="yes";document.getElementById("calcIdentify").click()`);
    check(`${width} identify knit`, await ev(`document.getElementById("identifyOut").textContent.includes("jacquard knit")`));
    await ev(`document.getElementById("lenM").value="3";document.getElementById("widM").value="1.47";document.getElementById("wGsm").value="220";document.getElementById("calcWeight").click()`);
    check(`${width} weight 970.2 grams`, await ev(`document.getElementById("weightOut").textContent.includes("970.2")`));
    await ev(`document.getElementById("cardRepeatCm").value="10";document.getElementById("picksPerCm").value="20";document.getElementById("calcCards").click()`);
    check(`${width} punched cards 200`, await ev(`document.getElementById("cardsOut").textContent.includes("200")`));
    await ev(`document.querySelector('[data-tab="log"]').click();
      document.getElementById("logDate").value="2026-12-30";document.getElementById("logItem").value="Navy polyester jacquard";
      document.getElementById("logMetres").value="2.5";document.getElementById("logPrice").value="1500";document.getElementById("logAdd").click()`);
    check(`${width} log add + totals`, await ev(`document.querySelectorAll("#logList li").length===1 && document.getElementById("logTotals").textContent.includes("2.5") && document.getElementById("logTotals").textContent.includes("1,500")`));
    await ev(`document.getElementById("logDate").value="2999-01-01";document.getElementById("logItem").value="x";
      document.getElementById("logMetres").value="1";document.getElementById("logAdd").click()`);
    check(`${width} future date rejected`, await ev(`document.querySelectorAll("#logList li").length===1 && document.getElementById("logError").textContent.length>0`));
    await ev(`document.querySelector('[data-tab="quiz"]').click();
      [1,0,2,1,0,2,1,0].forEach((a,i)=>{document.querySelector('input[name="q'+i+'"][value="'+a+'"]').checked=true});
      document.getElementById("quizSubmit").click()`);
    check(`${width} quiz 8/8`, await ev(`document.getElementById("quizOut").textContent.includes("8/8")`));
    await ev(`document.getElementById("langToggle").click()`);
    check(`${width} bangla toggle`, await ev(`document.body.textContent.includes("জ্যাকার্ড") && document.documentElement.lang==="bn"`));
    check(`${width} bn digits persist`, await ev(`localStorage.getItem("jacquard-lang")==="bn"`));
    check(`${width} no overflow bn`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    check(`${width} no console errors`, errors.length === 0);
    check(`${width} zero external requests`, net.length === 0);
    ws.close();
  } finally { chrome.kill(); }
}
console.log(`\n${pass}/${pass + fail} smoke passed`);
process.exit(fail ? 1 : 0);
