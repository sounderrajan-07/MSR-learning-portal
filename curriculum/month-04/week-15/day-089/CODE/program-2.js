import crypto from 'node:crypto';
const sign = (payload, secret) => crypto.createHmac('sha256', secret).update(payload).digest('hex');
console.log('Sig length:', sign('order_1|pay_1', 'secret').length);
