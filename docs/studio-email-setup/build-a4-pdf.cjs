// Prints index.html (the studio email setup guide) to the PDF beside it. Run: node docs/studio-email-setup/build-a4-pdf.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
  const p = await b.newPage({ viewport: { width: 1240, height: 900 } });
  await p.emulateMedia({ colorScheme: 'light' });
  await p.goto('file://' + __dirname + '/index.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.addStyleTag({ content: '@media print{.scroll{display:block!important;overflow:visible}.cards{display:none!important}table{min-width:0}.band{padding:14px 18px}h2{margin:18px 0 10px}th,td{padding:10px 12px;font-size:15px}.tile .v{font-size:20px}body{font-size:15px}tr{break-inside:avoid}h2:nth-of-type(2){break-before:page;margin-top:0}.check,.help{break-inside:avoid}.check{margin-top:22px}.help{font-size:16px}}' });
  await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
  await p.evaluate(() => { const t=document.querySelector('.tiles'); const h=document.querySelector('.help'); const c=document.querySelector('.check'); t.after(c); c.after(h); });
  await p.pdf({ path: __dirname + '/Studio email setup - hello@catepates.co.nz.pdf', format: 'A4', landscape: true, printBackground: true, margin: { top: '8mm', bottom: '8mm', left: '8mm', right: '8mm' } });
  await b.close();
})();
