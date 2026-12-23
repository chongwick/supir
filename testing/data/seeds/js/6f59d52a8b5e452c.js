let quotient = 0x1234567890abcdef12345678n;  // Bigger than one digit_t.
let dividend = quotient * 10n;
let result = dividend % quotient;
assertEquals(0n, result);
