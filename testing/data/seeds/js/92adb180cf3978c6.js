function Stringified(toString) {
  var valueOf = "-" + toString + "-";
  return {
    toString: function() { return toString; },
    valueOf: function() { return valueOf; }
  };
}

assertEquals("a.b.", "a.".concat(Stringified("b.")));
assertEquals("a.b.c.", "a.".concat(Stringified("b."), Stringified("c.")));
