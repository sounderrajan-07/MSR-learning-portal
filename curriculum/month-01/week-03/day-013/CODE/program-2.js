const items = ['HTML', 144, true, undefined, null];
for (const item of items) {
  console.log(item, '->', item === null ? 'null' : typeof item);
}
