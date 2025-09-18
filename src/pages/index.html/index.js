function isPrime(n) {
  if (n <= 1) return false;   // 0 and 1 are not prime
  if (n === 2) return true;   // 2 is prime

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;  // found a divisor → not prime
    }
  }
  return true;  // no divisors → prime
}

// Test the function
for (let num = 1; num <= 20; num++) {
  console.log(num, isPrime(num) ? "Prime" : "Not Prime");
}