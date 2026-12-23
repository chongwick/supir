function Cb(a, trigger) {
  var f, g;
  for(f = a.length; f--;) {
    g = a.charCodeAt(f);
    // This will fail after OSR if Runtime_StringCharCodeAt is modified
    // to iterates optimized frames and visit safepoint pointers.
    if (g == "C".charCodeAt(0)) {
      __native_OptimizeOsr();
      __native_PrepareFunctionForOptimization(Cb);
    }
  }
  return g;
}

var s1 = "long string to make cons string 1";
var s2 = "long string to make cons string 2";
__native_PrepareFunctionForOptimization(Cb);
Cb(s1 + s2);
__native_PrepareFunctionForOptimization(Cb);
Cb(s1);
var s3 = "string for triggering osr in Cb";
__native_PrepareFunctionForOptimization(Cb);
Cb(s3 + s3);
__native_PrepareFunctionForOptimization(Cb);
Cb(s1 + s2);
