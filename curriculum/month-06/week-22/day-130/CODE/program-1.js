async function sendEmailOrMock(to, subject) {
  if (!process.env.SMTP_HOST) {
    console.log(`[MOCK EMAIL] To: ${to} | Subject: ${subject}`);
    return { mocked: true };
  }
  return { mocked: false };
}
console.log(await sendEmailOrMock('user@demo.com', 'Welcome'));
