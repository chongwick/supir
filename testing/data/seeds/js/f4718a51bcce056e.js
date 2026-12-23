let dummy;

function round(x) {
  return Math.round(x);
}

function main() {
  const obj = {valueOf: function() { return 16; }};
  for (let i = 0; i < 1e4; ++i) {
    if (round(obj) !== 16) throw "Incorrect result";
  }
}

main();
