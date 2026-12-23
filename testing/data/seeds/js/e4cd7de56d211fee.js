function TestRace(str, f, ext, syncPointName) {
  // 1. JIT-compile the externalization function to minimize JS overhead during
  // the race.
  __native_PrepareFunctionForOptimization(ext);
  const warmup1 = str + "foo";
  __native_InternalizeString(warmup1);
  ext(warmup1);
  __native_OptimizeFunctionOnNextCall(ext);
  const warmup2 = str + "bar";
  __native_InternalizeString(warmup2);
  ext(warmup2);

  // 2. Kick off background compilation and pause it right before string
  // concatenation.
  __native_BlockAt("ConcurrentConcatenateStrings", 10000);
  __native_PrepareFunctionForOptimization(f);
  // Warm up with the string addition path.
  f(true);
  __native_OptimizeFunctionOnNextCall(f, "concurrent");
  // Trigger the compilation; do not use the string addition here since an
  // allocation might trigger a GC, which would deadlock with the sync point.
  f(false);

  // Calling assertTrue here would trigger JS allocations and interrupt checks,
  // causing a deadlock with a GC.
  let res0 = __native_WaitUntilBlocked("ConcurrentConcatenateStrings", 10000);

  // 3. Move the background thread forward to pause during the actual string
  // memory read.
  __native_BlockAt(syncPointName, 10000);
  let res1 = __native_Resume("ConcurrentConcatenateStrings");
  let res2 = __native_WaitUntilBlocked(syncPointName, 10000);

  // 4. Unblock the background thread and immediately try to externalize on the
  // main thread. The background thread is reading the string, and the main
  // thread will safely block until the background read completes.
  let res3 = __native_Resume(syncPointName);
  ext(str);

  // Safe to assert now that the background thread is free.
  assertTrue(res0);
  assertTrue(res1);
  assertTrue(res2);
  assertTrue(res3);
}

// Base length must be >= ConsString::kMinLength to form a ConsString, and
// concatenated length <= kConstantStringFlattenMaxSize to flatten directly.
const kBaseLen = 42;

const str1 = "A".repeat(kBaseLen);
__native_InternalizeString(str1);
function f1(do_string_op) { if (do_string_op) return str1 + "x"; return 0; }
function externalize1(s) { externalizeString(s); }
TestRace(str1, f1, externalize1, "StringWriteToFlatSeqOneByteString");

const str2 = "\u1234".repeat(kBaseLen);
__native_InternalizeString(str2);
function f2(do_string_op) { if (do_string_op) return str2 + "x"; return 0; }
function externalize2(s) { externalizeString(s); }
TestRace(str2, f2, externalize2, "StringWriteToFlatSeqTwoByteString");
