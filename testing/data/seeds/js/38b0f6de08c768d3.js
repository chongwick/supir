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

// Testing first execution of regexp with one-byte string subject.
re.test("a");
assertTrue(__native_RegexpHasBytecode(re, kLatin1));
assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
            !__native_RegexpHasNativeCode(re, kUnicode));
// Testing second execution of regexp now with a two-byte string subject.
// This will compile to native code because we have a single tick counter
// for both string representations.
re.test("π");
assertTrue(__native_RegexpHasBytecode(re, kLatin1));
assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
            __native_RegexpHasNativeCode(re,kUnicode));
// Testing tier-up when we're back to executing the regexp with a one byte
// string.
re.test("6");
assertTrue(!__native_RegexpHasBytecode(re, kLatin1) &&
            __native_RegexpHasNativeCode(re,kLatin1));
assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
            __native_RegexpHasNativeCode(re,kUnicode));
re.test("7");
assertTrue(!__native_RegexpHasBytecode(re, kLatin1) &&
            __native_RegexpHasNativeCode(re,kLatin1));
assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
            __native_RegexpHasNativeCode(re,kUnicode));

// Testing String.replace method for non-global regexps.
var subject = "a11";
re = /\w1/;
CheckRegexpNotYetCompiled(re);

subject.replace(re, "x");
assertTrue(__native_RegexpHasBytecode(re, kLatin1));
assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
            !__native_RegexpHasNativeCode(re, kUnicode));
subject.replace(re, "x");
assertTrue(!__native_RegexpHasBytecode(re, kLatin1) &&
            __native_RegexpHasNativeCode(re, kLatin1));
assertTrue(!__native_RegexpHasBytecode(re, kUnicode) &&
            !__native_RegexpHasNativeCode(re, kUnicode));

// Testing String.replace method for global regexps.
// This regexp will match, so it will execute twice, and tier-up.
let re_g = /\w1/g;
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

// Testing eager tier-up for very long strings.
let dna = "ATCG".repeat(251);

re_g = />.*\n|\n/;
CheckRegexpNotYetCompiled(re_g);

dna = dna.replace(re_g,"");
assertTrue(!__native_RegexpHasBytecode(re_g, kLatin1) &&
            __native_RegexpHasNativeCode(re_g, kLatin1));
assertTrue(!__native_RegexpHasBytecode(re_g, kUnicode) &&
            !__native_RegexpHasNativeCode(re_g, kUnicode));
