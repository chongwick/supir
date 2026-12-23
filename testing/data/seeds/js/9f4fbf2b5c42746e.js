var a;
var b;

code = "a = {x:8, y:9}; a.x";

assertEquals(8, eval(code));

code = "b = {z:a}; b.z.y";

assertEquals(9, eval(code));
