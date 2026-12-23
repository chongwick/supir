const cases = [
  "class C { #b; m(a) { a?.#b = 1; } }",
  "class C { #b; m(a) { a?.#b += 1; } }",
  "class C { #b; m(a) { ++a?.#b; } }",
  "class C { #b; m(a) { a?.#b++; } }",
  "class C { #b; m(a) { [a?.#b] = []; } }",
  "class C { #b; m(a) { ({x: a?.#b} = {}); } }",
  "class C { #b; m(a) { [...a?.#b] = []; } }",
  "class C { #b; m(a) { ({...a?.#b} = {}); } }",
  "class C { #b; m(a) { let [a?.#b] = []; } }",
  "class C { #b; m(a) { for (a?.#b of []) {} } }",
  "class C { #b; m(a) { for (a?.#b in {}) {} } }",
];

for (const code of cases) {
  assertThrows(() => eval(code), SyntaxError);
  assertThrows(() => eval("(" + code + ")"), SyntaxError);
}
