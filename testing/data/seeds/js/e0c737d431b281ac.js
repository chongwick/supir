var FPC = Function.prototype.call;
// Bound trampoline: lets us emit JSCall(FPC, FPC, t, r) at the call site
// *without* a post-switch GetNamedProperty/CheckMaps, so TryReuseDispatch's
// effect-chain check (Checkpoint -> EffectPhi) holds.
var B = FPC.bind(FPC);

function f0(){} function f1(){} function f2(){} function f3(){}
function f4(){} function f5(){} function f6(){} function f7(){}

__native_NeverOptimizeFunction(f0); __native_NeverOptimizeFunction(f1);
__native_NeverOptimizeFunction(f2); __native_NeverOptimizeFunction(f3);
__native_NeverOptimizeFunction(f4); __native_NeverOptimizeFunction(f5);
__native_NeverOptimizeFunction(f6); __native_NeverOptimizeFunction(f7);

// Per-arm effect so an EffectPhi survives at the switch merge.
function sink(){}
__native_NeverOptimizeFunction(sink);

// userFn: inlineable, NOT small (>30 bytecode bytes), and larger than bigFn so
// the polymorphic candidate's score (= frequency / total_size) is *lower* than
// bigFn's -- bigFn is popped from candidates_ first.
function userFn(a) {
  var s = a|0;
  s=s|1; s=s|2; s=s|3; s=s|4; s=s|5; s=s|6; s=s|7; s=s|8; s=s|9; s=s|10;
  s=s|11; s=s|12; s=s|13; s=s|14; s=s|15; s=s|16; s=s|17; s=s|18; s=s|19;
  return s;
}

// bigFn: NOT small (>30 bytes) so it is deferred to candidates_, and its body
// contains only kNoThrow ops (constants/locals -- entry stack-check is skipped
// for inlinees) so that after inlining the surrounding catch arm goes Dead.
function bigFn() {
  var a=1,b=2,c=3,d=4,e=5,f=6,g=7,h=8,
      i=9,j=10,k=11,l=12,m=13,n=14,o=15,p=16;
  return 0;
}

function opt(x) {
  // Preload everything that would otherwise emit a JSLoadGlobal /
  // hole-check inside the try block or after the switch merge.
  var fpc = FPC;
  var b   = B;
  var big = bigFn;
  var t   = userFn;
  try {
    big();                            // only throwing op in the try block
    t = fpc;
  } catch (e) {}
  // Phi2 = Phi(FPC, userFn) at the try/catch merge.

  var r = f0;
  switch (x & 7) {                    // 8 cases + implicit fallthrough = 9-way
    case 0: r = f0; sink(); break;
    case 1: r = f1; sink(); break;
    case 2: r = f2; sink(); break;
    case 3: r = f3; sink(); break;
    case 4: r = f4; sink(); break;
    case 5: r = f5; sink(); break;
    case 6: r = f6; sink(); break;
    case 7: r = f7; sink(); break;
  }
  // PhiN = Phi(f0, f0, f1, ..., f7) and EffectPhi at the switch merge.

  b(t, r);                            // the vulnerable site (no post-merge
                                      // property load / CheckMaps)
}

__native_PrepareFunctionForOptimization(bigFn);
__native_PrepareFunctionForOptimization(userFn);
__native_PrepareFunctionForOptimization(opt);
for (var i = 0; i < 16; i++) opt(i);  // hit every switch arm
__native_OptimizeFunctionOnNextCall(opt);
opt(0);
