function andTest0() {
  var a = 0;
  // Left subexpression is known false at compile time.
  return a != 0 && "failure";
}

assertFalse(andTest0());


function orTest0() {
  var a = 0;
  // Left subexpression is known true at compile time.
  return a == 0 || "failure";
}

assertTrue(orTest0());
