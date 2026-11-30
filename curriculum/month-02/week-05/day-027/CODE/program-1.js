// mathUtils.js
export const PI = 3.14159;
export function area(r) { return Number((PI * r * r).toFixed(2)); }
export default function circumference(r) { return Number((2 * PI * r).toFixed(2)); }
console.log(area(5), circumference(5));
