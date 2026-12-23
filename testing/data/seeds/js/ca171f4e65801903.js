eval("\"use strict\"; var w;");
foo = function() { throw 0; }
var x;

(function() {
    eval("test = function() { ~foo(~(0 ? ~x : x) ? 0 : 0); return Function(); }");
})();

// This loop count of 2000 was empirically determined to be the right amount to get this
// this issue to manifest.  Dropping or raising it may mask the issue and prevent it from
// manifesting.
for (var i = 0; i < 2000; ++i) {
    try {
        test();
    } catch(e) {
    }
}

foo = function() { };
test();
