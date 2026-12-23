function TestBuiltinSubclassing(Builtin) {
  if (!__native_IsDictPrototypesEnabled()) {
    // TODO(v8:11248) In the current implementation of v8_dict_prototypes,
    // prototypes are converted to dictionary mode in many places, but we don't
    // guarantee that they are *created* as dictionary mode objects, yet. This
    // will be fixed in the future. Until then, if v8_dict_prototypes is
    // enabled, we cannot always know for sure if a builtin has been converted
    // already or not.
     assertTrue(__native_HasFastProperties(Builtin));
  }
  assertTrue(__native_HasFastProperties(Builtin.prototype));
  assertEquals(!__native_IsDictPrototypesEnabled(),
               __native_HasFastProperties(Builtin.prototype.__proto__));

  class SubClass extends Builtin {}

  assertEquals(!__native_IsDictPrototypesEnabled(),
               __native_HasFastProperties(Builtin));
  assertEquals(!__native_IsDictPrototypesEnabled(),
               __native_HasFastProperties(Builtin.prototype));
  assertEquals(!__native_IsDictPrototypesEnabled(),
               __native_HasFastProperties(Builtin.prototype.__proto__));

}

let TypedArray = Uint8Array.__proto__;

TestBuiltinSubclassing(RegExp);
TestBuiltinSubclassing(Promise);
TestBuiltinSubclassing(Array);
TestBuiltinSubclassing(TypedArray);
TestBuiltinSubclassing(Uint8Array);
TestBuiltinSubclassing(Int8Array);
TestBuiltinSubclassing(Uint16Array);
TestBuiltinSubclassing(Int16Array);
TestBuiltinSubclassing(Uint32Array);
TestBuiltinSubclassing(Int32Array);
TestBuiltinSubclassing(Float32Array);
TestBuiltinSubclassing(Float64Array);
TestBuiltinSubclassing(Uint8ClampedArray);
