// 1. Verify refresh token -> 2. Compare hash with DB user.refreshTokenHash
// 3. Issue new accessToken + new refreshToken -> 4. Save new hash in DB
console.log('Refresh rotation prevents stolen token reuse');
