async function smokeCheck(baseUrl) {
  const res = await fetch(`${baseUrl}/api/v1/health`);
  console.log('Health:', res.status, res.ok);
}
console.log(typeof smokeCheck);
