const many_char_codes = new Array(11000).fill(48).join(",");
const loop_then_large_call = new Function(`
  for (let i = 0; i < 50; i++) {
    if (i === 49) return String.fromCharCode(${many_char_codes});
  }
`);

try {
  loop_then_large_call();
} catch (e) {
}
