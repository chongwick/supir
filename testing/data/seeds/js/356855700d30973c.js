var origExec = RegExp.prototype.exec;
RegExp.prototype.exec = function(s) { return origExec.call(this, s); };

// Step 2: Build a large replacement string (~8MB).
var bigRepl = "X";
for (var i = 0; i < 23; i++)
    bigRepl = bigRepl + bigRepl;
// bigRepl.length = 2^23 = 8388608

// Step 3: Source string with 300 matchable characters.
// 300 * 8MB = 2.4GB > String::MaxLength (2^31-1 = ~2.1GB)
var src = "A".repeat(300);

// Step 4: Match each character individually.
var re = /A/g;

var caught = false;
try {
    src.replace(re, function() { return bigRepl; });
} catch (e) {
    caught = true;
    if(e != "RangeError: Out of memory") throw new RuntimeError("unexpected exception "+e);
}
if(!caught) throw new RuntimeError("expected out of memory error");
