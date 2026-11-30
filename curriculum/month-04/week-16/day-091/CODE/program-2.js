const NEXT_STATUS = { pending: ['paid', 'cancelled'], paid: ['shipped'], shipped: ['delivered'] };
console.log('Can ship paid order:', NEXT_STATUS.paid.includes('shipped'));
