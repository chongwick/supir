var a = 1;
var b = 2;
var c = 4;

function f() { this.x = this.x | a | b | c | a | c; }

var o = {x:0, g:f}

o.g();

assertEquals(7, o.x);
