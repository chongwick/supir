Object.defineProperty(Boolean.prototype, "v",
                      {get:function() { return this; }});

function f(b) {
  return b.v;
}

assertEquals("object", typeof f(true));
assertEquals("object", typeof f(true));
assertEquals("object", typeof f(true));
assertEquals("object", typeof f(true));
