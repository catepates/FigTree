// Prints index.html (the studio email setup guide) to the PDF beside it. Run: node docs/studio-email-setup/build-a3-pdf.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
  const p = await b.newPage({ viewport: { width: 1500, height: 1000 } });
  await p.emulateMedia({ colorScheme: 'light' });
  await p.goto('file://' + __dirname + '/index.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.addStyleTag({ content: '@media print{.wrap{max-width:none}.top{grid-template-columns:minmax(0,1fr) 520px!important;align-items:start!important}.intro h2{margin-top:18px}.scroll{display:block!important;overflow:visible}.cards{display:none!important}table{min-width:0}.band{padding:14px 18px}h2{margin:18px 0 10px}th,td{padding:12px 14px;font-size:17px}.tile .v{font-size:20px}body{font-size:17px}tr{break-inside:avoid}.check,.help{break-inside:avoid}.check{margin-top:22px}.help{font-size:16px}}' });
  await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
  await p.evaluate(() => { const t=document.querySelector('.tiles'); const h=document.querySelector('.help'); const c=document.querySelector('.check'); t.after(c); c.after(h); const i=document.querySelector('.intro'); const h2=document.querySelectorAll('h2')[0]; i.append(h2,t,c,h); });
  await p.pdf({ path: __dirname + '/Studio email setup - hello@catepates.co.nz (A3).pdf', format: 'A3', landscape: true, printBackground: true, margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' }, scale: 0.89 });
  await b.close();
})();
