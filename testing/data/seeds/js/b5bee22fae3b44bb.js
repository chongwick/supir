const count = 1048573;
const filler = "()=>0;";
const s = filler.repeat(count) + "(x = eval('')) => {}";

assertThrows(() => {
  new Function(s);
}, SyntaxError, "Too many eval calls in script");
