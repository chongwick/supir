assertTrue(__native_ArraySpeciesProtector());
assertTrue(__native_PromiseSpeciesProtector());
assertTrue(__native_RegExpSpeciesProtector());
assertTrue(__native_TypedArraySpeciesProtector());
Object.defineProperty(RegExp.prototype, "constructor", { value: {} });
assertTrue(__native_ArraySpeciesProtector());
assertTrue(__native_PromiseSpeciesProtector());
assertFalse(__native_RegExpSpeciesProtector());
assertTrue(__native_TypedArraySpeciesProtector());
