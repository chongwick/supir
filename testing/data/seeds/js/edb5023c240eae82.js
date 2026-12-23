var o1 = { toString: function() { return 42; },
           valueOf: function() { return "37"; } };
var n1 = Number(o1);
var s1 = String(o1);
assertTrue(typeof n1 == "number");
assertTrue(typeof s1 == "string");

var trace = [];
var valueOfValue = 42;
var toStringValue = "foo";
function traceValueOf () {
  trace.push("vo");
  return valueOfValue;
};
function traceToString() {
  trace.push("ts");
  return toStringValue;
};
var valueOfFunc = traceValueOf;
var toStringFunc = traceToString;

var ot = { get toString() { trace.push("gts");
                            return toStringFunc; },
           get valueOf() { trace.push("gvo");
                           return valueOfFunc; }
};

var nt = Number(ot);
assertEquals(42, nt);
assertEquals(["gvo","vo"], trace);

trace = [];
var st = String(ot);
assertEquals("foo", st);
assertEquals(["gts","ts"], trace);

trace = [];
valueOfValue = ["not primitive"];
var nt = Number(ot);
assertEquals(Number("foo"), nt);
assertEquals(["gvo", "vo", "gts", "ts"], trace);

trace = [];
valueOfValue = 42;
toStringValue = ["not primitive"];
var st = String(ot);
assertEquals(String(42), st);
assertEquals(["gts", "ts", "gvo", "vo"], trace);

trace = [];
valueOfValue = ["not primitive"];
assertThrows("Number(ot)", TypeError);
assertEquals(["gvo", "vo", "gts", "ts"], trace);


toStringFunc = "not callable";
trace = [];
valueOfValue = 42;
var st = String(ot);
assertEquals(String(42), st);
assertEquals(["gts", "gvo", "vo"], trace);

valueOfFunc = "not callable";
trace = [];
assertThrows("String(ot)", TypeError);
assertEquals(["gts", "gvo"], trace);

toStringFunc = traceToString;
toStringValue = "87";
trace = [];
var nt = Number(ot);
assertEquals(87, nt);
assertEquals(["gvo", "gts", "ts"], trace);

assertThrows('Number(Symbol())', TypeError);
