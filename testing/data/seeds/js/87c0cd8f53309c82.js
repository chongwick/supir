function get_thin_string(a, b) {
  var str = a + b;  // Make a ConsString.
  return __native_ConstructThinString(str);
}

var str = get_thin_string('foofoo', 'barbarbar');

var re = /.o+ba./;
assertEquals(["foobar"], re.exec(str));
assertEquals(["foobar"], re.exec(str));
assertEquals(["foobar"], re.exec(str));

function CheckCS() {
  assertEquals("o", str.substring(1, 2));
  assertEquals("f".charCodeAt(0), str.charCodeAt(0));
  assertEquals("f", str.split(/oo/)[0]);
};
__native_PrepareFunctionForOptimization(CheckCS);
CheckCS();
__native_OptimizeFunctionOnNextCall(CheckCS);
CheckCS();

function CheckTF() {
  try {
  } catch (e) {
  }  // Turbofan.
  assertEquals("o", str.substring(1, 2));
  assertEquals("f".charCodeAt(0), str.charCodeAt(0));
  assertEquals("f", str.split(/oo/)[0]);
};
__native_PrepareFunctionForOptimization(CheckTF);
CheckTF();
__native_OptimizeFunctionOnNextCall(CheckTF);
CheckTF();

// Flat cons strings can point to a thin string.

function get_cons_thin_string(a, b) {
  // Make a ConsString.
  var s = a + b;
  // Flatten it.
  s.endsWith("a");
  // Internalize the first part.
  var o = {};
  o[s];
  return s;
}

var s = get_cons_thin_string("__________", "@@@@@@@@@@a");
s.match(/.*a/);
assertEquals("________", s.substring(0, 8));

function cc1(s) {
  assertEquals(95, s.charCodeAt(0));
  assertEquals(95, s.codePointAt(0));
};
__native_PrepareFunctionForOptimization(cc1);
cc1(s);
cc1(s);
__native_OptimizeFunctionOnNextCall(cc1);
cc1(s);

// Sliced strings can have a thin string as their parent.

function get_sliced_thin_string(a, b) {
  // Make a long thin string.
  var s = a + b;
  // Slice a substring out of it.
  var slice = s.substring(0, 20);
  // Make the original string thin.
  var o = {};
  o[s];
  return slice;
}

var t = get_sliced_thin_string(
    'abcdefghijklmnopqrstuvwxyz', 'abcdefghijklmnopqrstuvwxyz');
assertEquals("abcdefghijklmnopqrst", decodeURI(t));

function cc2(s) {
  assertEquals(97, s.charCodeAt(0));
  assertEquals(97, s.codePointAt(0));
};
__native_PrepareFunctionForOptimization(cc2);
cc2(t);
cc2(t);
__native_OptimizeFunctionOnNextCall(cc2);
cc2(t);

function string_table_lookup_sliced_thin_string(a, b) {
  // Make a ConsString.
  var s = a + b;
  // Slice a substring out of it.
  var slice = s.substring(0, 20);
  // Make the original string thin.
  var o = {};
  o[s];
  // Try to internalize the SlicedString.
  o[slice];
}

string_table_lookup_sliced_thin_string(
    'abcdefghijklmnopqrstuvwxyz', '0123456789');

function test(str) {
  let a = '1234567890abcdef' + str;
  assertEquals(a, '1234567890abcdeffoofoobarbarbar');
  let b = str + '1234567890abcdef';
  assertEquals(b, 'foofoobarbarbar1234567890abcdef');
  let c = a + b;
  assertEquals(
      c, '1234567890abcdeffoofoobarbarbarfoofoobarbarbar1234567890abcdef');
  let d = str + '1234567890abcdef' + str;
  assertEquals(d, 'foofoobarbarbar1234567890abcdeffoofoobarbarbar');
  let s = String(1.1);
  let e = '1234567890abcdef' + str + s;
  assertEquals(e, '1234567890abcdeffoofoobarbarbar1.1');
  let f = '1234567890abcdef' + s + str;
  assertEquals(f, '1234567890abcdef1.1foofoobarbarbar');
}

__native_PrepareFunctionForOptimization(test);
test(str);
__native_OptimizeFunctionOnNextCall(test);
test(str);
