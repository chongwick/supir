function callee() { return arguments.length; }

var caller = new Function("a", "return callee(" + Array(1024).fill("...a").join(", ") + ");");
noInline(caller);

for (var i = 0; i < testLoopCount; ++i)
    caller([]);

// Literals in eval code are not copy-on-write, so build this one as function code.
var big = new Function("return [" + Array(1 << 22).fill('"x"').join(",") + "];")();

var error = null;
try {
    caller(big);
} catch (e) {
    error = e;
}
if (!(error instanceof RangeError))
    throw new Error("Expected RangeError, got " + error);
