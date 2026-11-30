function evaluateGuess(secret, guess) {
  if (Number.isNaN(guess)) return 'Invalid number';
  if (guess === secret) return 'Correct!';
  return guess > secret ? 'Too High' : 'Too Low';
}
console.log(evaluateGuess(42, 30), evaluateGuess(42, 42));
