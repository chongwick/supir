assertTrue(__native_ArraySpeciesProtector());
assertTrue(__native_PromiseSpeciesProtector());
assertTrue(__native_RegExpSpeciesProtector());
assertTrue(__native_TypedArraySpeciesProtector());
Object.defineProperty(new BigUint64Array(8), "constructor", { value: {} });
assertTrue(__native_ArraySpeciesProtector());
assertTrue(__native_PromiseSpeciesProtector());
assertTrue(__native_RegExpSpeciesProtector());
assertFalse(__native_TypedArraySpeciesProtector());
