/*
 * ภาษา TH / EN สำหรับหน้าผังโรงงาน (โหมดฝัง ?embed=layout และหน้าใน Apps Script)
 *
 * แปลเฉพาะข้อความที่สำคัญ (ปุ่ม แท็บ คำอธิบายสี สถานะ หัวตาราง) — อาการเสีย/ชื่อโซนไม่แปล
 * วิธีทำงาน: ข้อความในหน้าเว็บยังเขียนเป็นภาษาไทยตามเดิม เมื่อเลือก EN ตัวนี้จะเปลี่ยนข้อความที่ตรงกับ
 *   EN (ตรงทั้งข้อความ) หรือ RULES (มีตัวเลข) เป็นภาษาอังกฤษ และเปลี่ยนกลับเป็นไทยได้
 * ไม่ต้องการให้แปลส่วนไหน: ใส่ translate="no" ที่ element นั้น
 * เพิ่มคำแปล: เพิ่มใน EN ด้านล่าง ('ข้อความไทย': 'English')
 *
 * อยู่ในเว็บ Maintenance Monitoring Center (iframe): ใช้ปุ่ม TH/EN ด้านบนของเว็บนั้น (ปุ่มในผังซ่อนไว้)
 *   เปิดผังเดี่ยว ๆ (ลิงก์ ?page=layout): มีปุ่ม TH/EN ข้างปุ่มเต็มจอ
 */
(function () {
  'use strict';

  const KEY = 'mtn.lang';
  const THAI = /[฀-๿]/;
  const ATTRS = ['title', 'placeholder', 'aria-label', 'data-label'];

  // ---------- คำแปล (ข้อความไทยทั้งข้อความ → อังกฤษ) ----------
  const EN = {
    // ส่วนหัวผัง / แท็บ
    'รวมทุกโรง': 'All plants',
    'ทุกโรง': 'All plants',
    'เลือกโรง': 'Select plant',
    'หารหัสเครื่องบนผัง': 'Find code',
    'ค้นหาเครื่องบนผัง': 'Search machine on map',
    'เต็มจอ': 'Full screen',
    'ขยายผังเต็มจอ': 'Full screen',
    'ย่อกลับ': 'Exit full screen',
    'ออกจากเต็มจอ (Esc)': 'Exit full screen (Esc)',
    'แตะชื่อโรงเพื่อเปิดผังโรงนั้น': 'Tap a plant name to open it',
    'แตะเครื่องเพื่อดูรายละเอียด': 'Tap a machine for details',
    'แตะชื่อโซนเพื่อกรองรายการ': 'Tap a zone name to filter the list',
    // คำอธิบายสี / สถานะ
    'ปกติ / ปิดงานแล้ว': 'Normal / closed',
    'เสีย (มีงานค้าง)': 'Broken (open job)',
    'เครื่องหยุด': 'Machine stopped',
    'เครื่องไม่หยุด': 'Not stopped',
    'เครื่องไม่หยุด (มีงานค้าง)': 'Not stopped (open job)',
    'ไม่หยุด': 'Not stopped',
    'ไม่หยุดนอกอาคาร': 'Not stopped outside',
    'กำลังทำ PM': 'Under PM',
    'กำลังทำ PM (บำรุงรักษาตามแผน)': 'Under PM (planned maintenance)',
    'ปกติ': 'Normal',
    'เสีย': 'Broken',
    'หยุด': 'Stopped',
    'หยุดทำงาน': 'Stopped',
    'ยังทำงานได้': 'Still running',
    'เสีย หยุดทำงาน': 'Broken · stopped',
    'เสีย เครื่องหยุดทำงาน': 'Broken · machine stopped',
    'เสีย มีงานค้าง': 'Broken · open job',
    'ทุกเครื่องปกติ': 'All machines normal',
    'ไม่มีงานซ่อมค้าง': 'No open repair jobs',
    // รายการเครื่องเสีย
    'เครื่องเสีย': 'Broken machines',
    'เครื่องที่เสีย': 'Broken machines',
    'เครื่องที่หยุด': 'Stopped machines',
    'แสดงตำแหน่งบนผัง': 'Show on map',
    'ซ่อนรายการ': 'Hide list',
    'แสดงรายการเครื่องหยุด': 'Show stopped machines',
    'หยุดนอกอาคาร': 'Stopped outside',
    // ตารางเครื่องจักร
    'เครื่องจักร': 'Machines',
    'ทั้งหมด': 'All',
    'กรองสถานะเครื่อง': 'Filter by status',
    'รหัสหรือรายละเอียด': 'Code or detail',
    'ค้นหาเครื่องจักร': 'Search machines',
    'รหัส': 'Code',
    'รายละเอียด': 'Detail',
    'โรง / โซน': 'Plant / Zone',
    'โรง': 'Plant',
    'โซน': 'Zone',
    'สถานะ': 'Status',
    'ไม่ระบุโซน': 'No zone',
    'ไม่ทราบตำแหน่ง': 'Unknown location',
    'ไม่มีเครื่องตามเงื่อนไขนี้': 'No machines match this filter',
    // หน้าต่างรายละเอียดเครื่อง
    'ปิดหน้าต่าง': 'Close',
    'ปิด': 'Close',
    'ประวัติซ่อมล่าสุด': 'Recent repairs',
    'ยังไม่มีประวัติ': 'No history yet',
    'ดูรายละเอียดงาน': 'View job',
    'ใบงานจาก Monitoring Center (Google Sheet)': 'Work order from Monitoring Center (Google Sheet)',
    'ปิดงานที่ระบบนั้น': 'close it in that system',
    // (N)/(O) และปิดงานบนผัง
    '(N) = แจ้งวันนี้': '(N) = reported today',
    '(O) = ค้างจากวันก่อน': '(O) = open since an earlier day',
    'ปิดงานบนผัง': 'Close on layout',
    'ลบออกจากผัง': 'Remove from layout',
    'ปิดงานปกติ (ชีตเปลี่ยน)': 'Close job (updates sheet)',
    'รหัสนี้ไม่มีบนผัง — กดเพื่อลบออกจากผังหรือปิดงาน': 'This code is not on the map — tap to remove it or close the job',
    'ใบงานจาก Monitoring Center': 'Work order from Monitoring Center',
    'ปิดบนผังนี้เท่านั้น ข้อมูลในชีตไม่เปลี่ยน': 'closing only hides it on this layout, the sheet is not changed',
    'ปิดงานผ่านฟอร์ม ข้อมูลในชีทเปลี่ยน': 'closed through the form, the sheet is updated',
    'ไม่พบบนผัง': 'Not on map',
    'รหัสนี้ไม่มีบนผัง': 'This code is not on the map',
    'รหัสนี้ไม่มีบนผัง — กดเพื่อปิดงาน': 'This code is not on the map — tap to close the job',
    'เครื่องจะแสดงเป็นปกติ (สีเขียว) — ไม่แก้ข้อมูลในชีต': 'The machine will show as normal (green). The sheet is not changed.',
    'ปิดงาน': 'Close job',
    'แตะตรงนี้เพื่อเปิดฟอร์มปิดงาน': 'Tap here to open the close-job form',
    'จะเปิดฟอร์มปิดงาน — ส่งฟอร์มแล้วกลับมาหน้านี้ งานถึงจะปิดบนผัง': 'The close-job form will open. The job closes on the map after you submit the form and come back here.',
    'เปิดฟอร์มปิดงาน': 'Open close-job form',
    'จะเปิดฟอร์มปิดงาน — ส่งฟอร์มแล้ว เครื่องจะกลับเป็นสีเขียวเองเมื่อชีทอัปเดต': 'The close-job form will open. After you submit it, the machine turns green by itself once the sheet updates.',
    'ส่งแล้ว = ปิดงานบนผัง เครื่องกลับเป็นสีเขียว': 'Submitted = close the job on the map (machine turns green)',
    'ส่งแล้ว ปิดงาน': 'Submitted, close job',
    'ยังไม่ส่ง': 'Not yet',
    'ยกเลิก': 'Cancel',
    'ยืนยัน': 'Confirm',
    // ผัง
    'นอกอาคาร': 'Outside',
    'PM นอกอาคาร': 'PM outside',
    'เสียนอกอาคาร': 'Broken outside',
    'ขยาย': 'Zoom in',
    'ย่อ': 'Zoom out',
    'แสดงทั้งผัง': 'Fit to screen',
    'หมุนผัง': 'Rotate map',
    'หมุนผังเป็นแนวนอน': 'Rotate to landscape',
    'แสดงผังแนวตั้ง (ตามแบบ)': 'Portrait view (as drawn)',
    // ใบงานจากชีต / เข้าสู่ระบบ
    'ใบงานจาก Google Sheet': 'Work orders from Google Sheet',
    'กำลังโหลดใบงานจาก Google Sheet…': 'Loading work orders from Google Sheet…',
    'รหัสในใบงานที่ไม่มีบนผัง:': 'Codes in work orders that are not on the map:',
    'เข้าสู่ระบบเพื่อดูใบงาน': 'Sign in to view work orders',
    'ใช้ Email และรหัสผ่านเดียวกับ Maintenance Monitoring Center (ชีต AuthorizedUsers)':
      'Use the same email and password as Maintenance Monitoring Center (AuthorizedUsers sheet)',
    'รหัสผ่าน': 'Password',
    'ภายหลัง': 'Later',
    'เข้าสู่ระบบ': 'Sign in',
    'ออกจากระบบ': 'Sign out',
    'กำลังตรวจสอบ…': 'Checking…',
    'เข้าสู่ระบบแล้ว กำลังโหลดใบงาน…': 'Signed in. Loading work orders…',
  };

  // ---------- ข้อความที่มีตัวเลข/ชื่อ (ตรวจทั้งข้อความ) ----------
  const RULES = [
    [/^โรง ([\w.]+)$/, 'Plant $1'],
    [/^ปกติ (\d+)$/, 'Normal $1'],
    [/^เสีย (\d+)$/, 'Broken $1'],
    [/^เสีย (\d+) \(หยุด (\d+)\)$/, 'Broken $1 (stopped $2)'],
    [/^หยุด (\d+)$/, 'Stopped $1'],
    [/^ไม่หยุด (\d+)$/, 'Not stopped $1'],
    [/^([A-Z0-9][\w.\-/]*) หยุด$/i, '$1 stop'],                    // ป้ายบนผัง เช่น "D229 หยุด"
    [/^ค้าง (.+)$/, 'Open $1'],                                     // "ค้าง 2 h" / โซน "ค้าง 3"
    [/^เริ่ม PM (.+)$/, 'PM $1'],
    [/^เริ่ม (.+)$/, 'Started $1 ago'],
    [/^งานค้าง \((\d+)\)$/, 'Open jobs ($1)'],
    [/^\(\+(\d+) งาน\)$/, '(+$1 more)'],
    [/^สถานะ: (.+)$/, 'Status: $1'],
    [/^อัปเดต (.+)$/, 'Updated $1'],
    [/^ไม่พบรหัสบนผัง (\d+) รหัส$/, '$1 codes not on the map'],
    [/^(.+) \((\d+) ใบ\)$/, '$1 ($2 work orders)'],
    [/^ไม่มีงานซ่อมค้างใน(.+)$/, (m, p) => `No open repair jobs in ${one(p) || p}`],
    [/^ไม่พบเครื่อง "(.+)" บนผัง$/, 'Machine "$1" not found on the map'],
    [/^พบ (\d+) เครื่อง แสดงเครื่องแรก: (.+)$/, 'Found $1 machines, showing the first: $2'],
    [/^ปิด (.+)$/, 'Closed $1'],
    [/^ไลน์ (.+)$/, 'Line $1'],
    [/^ปิดงาน (\S+) \((.+)\) บนผังนี้\?$/, 'Close job $1 ($2) on this layout?'],
    [/^ปิดงาน (\S+) \((.+)\)\?$/, 'Close job $1 ($2)?'],
    [/^ส่งฟอร์มปิดงาน (\S+) \((.+)\) แล้วหรือยัง\?$/, 'Did you submit the close-job form for $1 ($2)?'],
    [/^ยังไม่ปิดงาน (\S+) — ส่งฟอร์มแล้วกดปิดงานอีกครั้ง$/, 'Job $1 not closed — submit the form, then press close again'],
    [/^กำลังตรวจการปิดงาน (\S+) ในชีท…$/, 'Checking the sheet for job $1…'],
    [/^ปิดงาน (\S+) เรียบร้อย — ชีทอัปเดตแล้ว$/, 'Job $1 closed — the sheet is updated'],
    [/^ยังไม่พบการปิดงาน (\S+) ในชีท — ถ้ายังไม่ได้ส่งฟอร์ม กดปิดงานอีกครั้ง$/, 'Job $1 is not closed in the sheet yet — if you haven\'t submitted the form, press close again'],
    [/^ปิดงาน (\S+) แล้ว — แตะเพื่อยกเลิก$/, 'Job $1 closed — tap to undo'],
    [/^เปิดงาน (\S+) กลับมาแล้ว$/, 'Job $1 reopened'],
    [/^ปิดงานไม่สำเร็จ: (.+)$/, 'Could not close the job: $1'],
    [/^ยกเลิกไม่สำเร็จ: (.+)$/, 'Could not undo: $1'],
  ];

  /** แปลข้อความเดี่ยว (ตัดช่องว่างหัวท้ายแล้ว) — คืน null ถ้าไม่มีคำแปล */
  function one(s) {
    if (Object.prototype.hasOwnProperty.call(EN, s)) return EN[s];
    for (const [re, rep] of RULES) {
      const m = s.match(re);
      if (m) return typeof rep === 'function' ? rep(...m) : s.replace(re, rep);
    }
    return null;
  }
  /** แปลทีละส่วนที่คั่นด้วย "·" เช่น "โรง 2 · ลานด้านเหนือ" → "Plant 2 · ลานด้านเหนือ" (ส่วนที่ไม่มีคำแปลคงเดิม) */
  function parts(s, sep) {
    if (!s.includes(sep)) return null;
    let hit = false;
    const out = s.split(sep).map(p => {
      const c = p.trim();
      const v = c && THAI.test(c) ? one(c) : null;
      if (v == null) return p;
      hit = true;
      return p.replace(c, () => v);
    });
    return hit ? out.join(sep) : null;
  }
  /** แปลข้อความ (คงช่องว่างหัวท้ายไว้) — คืน null ถ้าไม่มีอะไรเปลี่ยน */
  function tr(s) {
    const core = s.trim();
    if (!core || !THAI.test(core)) return null;
    let v = one(core);
    if (v == null && core.includes('\n')) {            // หลายบรรทัด (เช่น title): แปลทีละบรรทัด
      let hit = false;
      const lines = core.split('\n').map(l => { const x = tr(l); if (x != null) hit = true; return x ?? l; });
      if (hit) v = lines.join('\n');
    }
    if (v == null) v = parts(core, '·');
    if (v == null) return null;
    const i = s.indexOf(core);
    return s.slice(0, i) + v + s.slice(i + core.length);
  }

  // ---------- เปลี่ยนข้อความในหน้า (จำข้อความไทยเดิมไว้เพื่อเปลี่ยนกลับ) ----------
  const textOrig = new WeakMap();     // Text node → { th, en }
  const attrOrig = new WeakMap();     // Element → { attr: { th, en } }
  const skip = el => !el || !!el.closest('[translate="no"], script, style, textarea, [contenteditable]');

  function doText(n) {
    const cur = n.data;
    const rec = textOrig.get(n);
    if (rec && cur === rec.en) return;
    textOrig.delete(n);
    if (!THAI.test(cur) || skip(n.parentElement)) return;
    const en = tr(cur);
    if (en == null) return;
    textOrig.set(n, { th: cur, en });
    n.data = en;
  }
  function doAttrs(el) {
    let rec = attrOrig.get(el);
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v == null) continue;
      if (rec && rec[a] && rec[a].en === v) continue;
      if (rec) delete rec[a];
      if (!THAI.test(v) || skip(el)) continue;
      const en = tr(v);
      if (en == null) continue;
      if (!rec) attrOrig.set(el, (rec = {}));
      rec[a] = { th: v, en };
      el.setAttribute(a, en);
    }
  }
  const SEL = ATTRS.map(a => `[${a}]`).join(',');
  function translateTree(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) doText(n);
    if (root.matches(SEL)) doAttrs(root);
    root.querySelectorAll(SEL).forEach(doAttrs);
  }
  function restoreTree(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const rec = textOrig.get(n);
      if (rec && n.data === rec.en) n.data = rec.th;
      textOrig.delete(n);
    }
    root.querySelectorAll(SEL).forEach(el => {
      const rec = attrOrig.get(el);
      if (!rec) return;
      for (const a of Object.keys(rec)) if (el.getAttribute(a) === rec[a].en) el.setAttribute(a, rec[a].th);
      attrOrig.delete(el);
    });
  }

  const observer = new MutationObserver(list => {
    for (const r of list) {
      if (r.type === 'characterData') doText(r.target);
      else if (r.type === 'attributes') doAttrs(r.target);
      else r.addedNodes.forEach(translateTree);
    }
  });
  const watch = on => {
    if (on) observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    else observer.disconnect();
  };

  // ---------- สถานะภาษา ----------
  let lang = 'th';
  try { if (localStorage.getItem(KEY) === 'en') lang = 'en'; } catch (e) { /* โหมดส่วนตัว */ }
  let enabled = false;
  const framed = (() => { try { return window.top !== window; } catch (e) { return true; } })();
  const tellTop = msg => { if (framed) try { window.top.postMessage(msg, '*'); } catch (e) { /* ignore */ } };

  function syncButtons() {
    document.querySelectorAll('[data-set-lang]').forEach(b => {
      const on = b.dataset.setLang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  /** เปลี่ยนภาษา — fromUser = กดปุ่มในผังเอง (บอกเว็บแม่ให้เปลี่ยนตาม) */
  function set(next, fromUser) {
    next = next === 'en' ? 'en' : 'th';
    if (fromUser) tellTop({ mtnLang: next });
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
    if (!enabled) return;
    apply();
    document.dispatchEvent(new CustomEvent('mtn:lang', { detail: lang }));
  }

  function apply() {
    document.documentElement.lang = lang;
    syncButtons();
    if (lang === 'en') { translateTree(document.body); watch(true); }
    else { watch(false); restoreTree(document.body); }
  }

  /** เปิดใช้ (เรียกตอนเข้าโหมดผังแบบฝัง) */
  function enable() {
    if (enabled) return;
    enabled = true;
    apply();
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-set-lang]');
      if (b) set(b.dataset.setLang, true);
    });
    window.addEventListener('message', e => {
      const v = e.data && e.data.mtnLang;
      if (v !== 'th' && v !== 'en') return;
      // อยู่ในเว็บ Maintenance Monitoring Center: ใช้ปุ่มภาษาของเว็บนั้น ซ่อนปุ่มในผัง
      if (e.data.mtnHost) document.documentElement.classList.add('lang-host');
      set(v, false);
    });
    tellTop({ mtnLangAsk: 1 });          // อยู่ในเว็บแม่: ขอภาษาที่เลือกไว้
  }

  window.I18N = {
    get lang() { return enabled ? lang : 'th'; },
    get locale() { return enabled && lang === 'en' ? 'en-GB' : 'th-TH'; },
    enable,
    set: v => set(v, true),
    /** แปลข้อความเดียว (ใช้ในโค้ด) */
    t: s => (enabled && lang === 'en' ? tr(s) ?? s : s),
  };
})();
