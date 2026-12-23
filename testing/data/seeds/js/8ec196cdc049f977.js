const kLatin1 = true;
const kUnicode = false;

function CheckRegexpNotYetCompiled(regexp) {
  assertFalse(__native_RegexpHasBytecode(regexp, kLatin1) &&
              __native_RegexpHasNativeCode(regexp, kLatin1));
  assertFalse(__native_RegexpHasBytecode(regexp, kUnicode) &&
              __native_RegexpHasNativeCode(regexp, kUnicode));
}

// Testing RegExp.test method which calls into Runtime_RegExpExec.
let re = new RegExp('^.$');
CheckRegexpNotYetCompiled(re);

// Testing first five executions of regexp with one-byte string subject.
for (var i = 0; i < 5; i++) {
  re.test("a");
  assertTrue(__native_RegexpHasBytecode(re, kLatin1));
  assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
              !__native_RegexpHasNativeCode(re, kUnicode));
}
// Testing the tier-up to native code.
re.test("a");
assertTrue(!__native_RegexpHasBytecode(re, kLatin1) &&
            __native_RegexpHasNativeCode(re,kLatin1));
assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
            !__native_RegexpHasNativeCode(re,kUnicode));
re.test("a");
assertTrue(!__native_RegexpHasBytecode(re, kLatin1) &&
            __native_RegexpHasNativeCode(re,kLatin1));
assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
            !__native_RegexpHasNativeCode(re,kUnicode));
// Testing that the regexp will compile to native code for two-byte string
// subject as well, because we have a single tick counter for both string
// representations.
re.test("π");
assertTrue(!__native_RegexpHasBytecode(re, kLatin1) &&
            __native_RegexpHasNativeCode(re,kLatin1));
assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
            __native_RegexpHasNativeCode(re,kUnicode));

// Testing String.replace method for non-global regexps.
var subject = "a1111";
re = /\w1/;
CheckRegexpNotYetCompiled(re);

for (var i = 0; i < 5; i++) {
  subject.replace(re, "x");
  assertTrue(__native_RegexpHasBytecode(re, kLatin1));
  assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
              !__native_RegexpHasNativeCode(re, kUnicode));
}

subject.replace(re, "x");
assertTrue(!__native_RegexpHasBytecode(re, kLatin1) &&
            __native_RegexpHasNativeCode(re, kLatin1));
assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
            !__native_RegexpHasNativeCode(re, kUnicode));

// This regexp will match, so it will execute five times, and tier-up.
re_g = /\w/g;
CheckRegexpNotYetCompiled(re_g);
subject.replace(re_g, "x");
assertTrue(!__native_RegexpHasBytecode(re_g, kLatin1) &&
            __native_RegexpHasNativeCode(re_g, kLatin1));
assertTrue(!__native_RegexpHasBytecode(re_g, kUnicode) &&
            !__native_RegexpHasNativeCode(re_g, kUnicode));

// Testing String.replace method for global regexps with a function as a
// parameter. This will tier-up eagerly and compile to native code right
// away, even though the regexp is only executed once.
function f() { return "x"; }
re_g = /\w2/g;
CheckRegexpNotYetCompiled(re_g);
subject.replace(re_g, f);
assertTrue(!__native_RegexpHasBytecode(re_g, kLatin1) &&
            __native_RegexpHasNativeCode(re_g, kLatin1));
assertTrue(!__native_RegexpHasBytecode(re_g, kUnicode) &&
            !__native_RegexpHasNativeCode(re_g, kUnicode));
