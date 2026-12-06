// Chơi thử cả ván Phần 2 «Người thứ sáu» ở phòng VIP 1 (5 người, chế độ máy chủ).
// Cần bản chép repo: config.js để trống KBS_GOOGLE_CLIENT_ID, http.server 8080 + server/server.js; VIP=<mật khẩu VIP 1> node tools/e2e-p2.js
const { chromium } = require("playwright");
const BASE = "http://127.0.0.1:8080/index.html?dev=1&vu=hoa-su&server=" + encodeURIComponent("ws://127.0.0.1:8787");
const ok = (c, t) => { if (!c) { console.error("❌ " + t); process.exitCode = 1; } else console.log("✓ " + t); };
const PW = process.env.VIP;
(async () => {
  const browser = await chromium.launch(); const errs = [];
  const mk = async (n) => { const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(n + ": " + e.message)); await p.goto(BASE); await p.waitForSelector(".sroom"); return p; };
  const view = (p) => p.evaluate(() => window.__kbs.ui.view);
  const yes = async (p) => { await p.waitForSelector(".overlay [data-yes]", { timeout: 5000 }); await p.click(".overlay [data-yes]"); };
  const P = [];
  const a = await mk("A"); await a.fill("#sanhName", "An"); await a.click('[data-slot="HSVIP1"]');
  await a.waitForSelector(".overlay input"); await a.fill(".overlay input", PW); await a.click(".overlay [data-yes]");
  await a.waitForFunction(() => window.__kbs.ui.view && window.__kbs.ui.view.code === "HSVIP1", null, { timeout: 10000 }); P.push(a);
  for (const n of ["Bình", "Chi", "Dũng", "Em"]) { const p = await mk(n); await p.fill("#sanhName", n); await p.fill("#codeIn", "HSVIP1"); await p.click("#joinBtn"); await p.waitForSelector(".overlay input", { timeout: 10000 }); await p.fill(".overlay input", PW); await p.click(".overlay [data-yes]"); await p.waitForFunction(() => window.__kbs.ui.view && window.__kbs.ui.view.me, null, { timeout: 10000 }); P.push(p); }
  ok(/Người thứ sáu/.test(await a.textContent("#caseTitleSmall")), "phòng VIP 1 hiện tên Phần 2: Người thứ sáu");
  for (let i = 0; i < 5; i++) { await P[i].click("[data-act=pick][data-id=NV" + (i + 1) + "]"); await P[i].waitForTimeout(400); }
  await a.waitForTimeout(800);
  await a.click("[data-act=start]"); try { await yes(a); } catch (e) {}
  await a.waitForTimeout(1500); await a.screenshot({ path: "/tmp/e2ep2/start.png" }); console.log(JSON.stringify((await view(a)).players.map(p=>[p.name,p.charId])), (await view(a)).phase);
  await a.waitForFunction(() => window.__kbs.ui.view.started || window.__kbs.ui.view.phase >= 0, null, { timeout: 10000 });
  const key = (p) => p.evaluate(() => window.KBS_CASES["hoa-su"].phases[window.__kbs.ui.view.phase].key);
  const shut = (p) => p.evaluate(() => { const o = document.getElementById("overlay"); if (o) o.hidden = true; });
  const next = async () => { for (const p of P) await shut(p); const k0 = await key(a); await a.click("#nextBtn"); await yes(a); await a.waitForFunction((k) => window.KBS_CASES["hoa-su"].phases[window.__kbs.ui.view.phase].key !== k, k0, { timeout: 10000 }); await a.waitForTimeout(700); };
  while ((await key(a)) !== "read") await next();
  for (let i = 0; i < 5; i++) { const v = await view(P[i]); const ids = (v.myCards || []).map((c) => c); ok(ids.length === 1, "NV" + (i + 1) + " nhận thẻ riêng đầu ván: " + JSON.stringify(ids)); }
  await a.screenshot({ path: "/tmp/e2ep2/read.png" });
  while ((await key(a)) !== "search1") await next();
  for (const p of P) for (let k = 0; k < 4; k++) { const b = await p.$("[data-act=search]:not([disabled])"); if (!b) break; await shut(p); await b.click(); await p.waitForTimeout(500); }
  const v1 = await view(a); ok(v1.publicCards.length >= 10, "vòng 1: lục soát mở thẳng cho cả bàn (" + v1.publicCards.length + " thẻ chung)");
  await a.screenshot({ path: "/tmp/e2ep2/search1.png" });
  while ((await key(a)) !== "search2") await next();
  for (const p of P) for (let k = 0; k < 4; k++) { const b = await p.$("[data-act=search]:not([disabled])"); if (!b) break; await shut(p); await b.click(); await p.waitForTimeout(500); }
  const vq = await view(P[0]); ok((vq.myCards || []).some((c) => c === "R2-08"), "Quân nhận lời khai R2-08 ở vòng 2");
  while ((await key(a)) !== "talk2") await next();
  // Tư (P[4]) đưa P-T cho Quân
  const quanPid = (await view(P[0])).me.pid || (await P[0].evaluate(() => window.__kbs.ui.view.me.pid));
  await shut(P[4]); await P[4].click('[data-tab="clues"]').catch(() => {}); await P[4].click("[data-act=boardView]").catch(() => {}); await P[4].waitForTimeout(600);
  const sel = await P[4].$('select[data-act=give][data-id="P-T"]'); ok(!!sel, "Tư thấy ô Đưa cho… ở thẻ P-T");
  if (sel) { await sel.selectOption(quanPid); await yes(P[4]); await P[4].waitForTimeout(800); }
  // Diệp (P[3]) dẫn chứng R2-03
  await shut(P[3]); await P[3].click('[data-tab="clues"]').catch(() => {}); await P[3].click("[data-act=boardView]").catch(() => {}); await P[3].waitForTimeout(600);
  const cb = await P[3].$('[data-act=cite][data-id="R2-03"]'); ok(!!cb, "Diệp thấy nút Dẫn chứng trước cả bàn ở R2-03");
  if (cb) { await cb.click(); await yes(P[3]); await P[3].waitForTimeout(800); }
  await P[3].screenshot({ path: "/tmp/e2ep2/talk2.png" });
  while ((await key(a)) !== "vote") await next();
  const C = await a.evaluate(() => window.KBS_CASES["hoa-su"]);
  for (let i = 0; i < 5; i++) { const p = P[i]; await shut(p); await p.click('[data-tab="vote"]').catch(() => {}); await p.waitForTimeout(300);
    const qs = await p.$$eval(".vote h3", (h) => h.length); if (i === 0) ok(qs === 5, "phiếu có 5 câu (" + qs + ")");
    const ans = { culprit: i < 4 ? "NV2" : "NV4", time: C.ballot.time.answer, motive: C.ballot.motive.answer }; (C.ballot.extra || []).forEach((q) => (ans[q.id] = q.answer));
    for (const q in ans) { await p.click('[data-act=ballot][data-q="' + q + '"][data-v="' + ans[q] + '"]'); await p.waitForTimeout(150); }
    if (i === 0) await p.screenshot({ path: "/tmp/e2ep2/vote.png", fullPage: true });
    await p.click("[data-act=submitVote]"); await yes(p); await p.waitForTimeout(500); }
  await a.waitForFunction(() => window.__kbs.ui.view.results, null, { timeout: 15000 });
  const R = (await view(a)).results; ok(R.caught, "bắt được Lan");
  console.log(R.rows.map((r) => r.charId + "=" + r.score).join(" "));
  await a.click('[data-tab="result"]').catch(() => {}); await a.waitForTimeout(500); await a.screenshot({ path: "/tmp/e2ep2/result.png", fullPage: true });
  console.log(errs.length ? "LỖI TRANG:\n" + errs.join("\n") : "không có lỗi trang");
  await browser.close();
})().catch(async (e) => { console.error("HỎNG:", e.message); process.exit(1); });
