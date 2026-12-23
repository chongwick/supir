function regress_1227752(power) {
  let a = 2n ** power;
  let a_squared = a * a;
  let expected = 2n ** (2n * power);
  assertEquals(expected, a_squared);
}
regress_1227752(48016n);  // This triggered the bug on 32-bit platforms.
regress_1227752(95960n);  // This triggered the bug on 64-bit platforms.
