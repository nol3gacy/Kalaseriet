// Order email content check, no sending: node --import ./scripts/ts-resolve.mjs scripts/order-email.test.mts
import assert from 'node:assert'
import { buildOrderEmail } from '../lib/email.ts'
const items = [
  { productId: 'p01', name: 'Piratkalaset för 4-åringar', downloadUrl: 'https://example.invalid/dl1' },
  { productId: 'p11', name: 'Piratkalaset för 5-åringar', downloadUrl: 'https://example.invalid/dl2' },
  { productId: 'p99', name: 'Testkalaset för 6-åringar', downloadUrl: 'https://example.invalid/dl3' }, // no theme page, so no guide
]
const { html, text } = buildOrderEmail(items, 'https://kalaseriet.se/tack?session_id=x')
assert.equal((html.match(/Ladda ner ›/g) || []).length, 3, 'one button per item')
assert.equal((html.match(/guide till piratkalas/g) || []).length, 1, 'two ages of one theme give one guide link')
assert.ok(!/testkalas/i.test(html.split('Så här gör du')[1]), 'no guide link for a theme without a guide')
assert.ok(html.includes('https://kalaseriet.se/kalasbloggen/tema-piratkalas'), 'absolute guide URL')
assert.ok(html.includes('Öppna din ordersida') && !html.includes('orderssida'), 'typo fixed')
assert.ok(text.includes('Piratkalaset för 4-åringar: https://example.invalid/dl1') && text.includes('https://kalaseriet.se/faq'), 'text part has links')
assert.equal((html.match(/dl\d&format=pdf/g) || []).length, 3, 'one print-PDF link per item')
assert.ok(text.includes('https://example.invalid/dl1&format=pdf'), 'text part has the PDF link')
const none = buildOrderEmail([items[2]])
assert.ok(!none.html.includes('Läs vår guide') && !none.html.includes('ordersida'), 'no guide and no order page line when absent')
console.log('all email checks passed')
