assertTrue(__native_ArraySpeciesProtector());
assertTrue(__native_PromiseSpeciesProtector());
assertTrue(__native_RegExpSpeciesProtector());
assertTrue(__native_TypedArraySpeciesProtector());
Object.defineProperty(new Promise(() => { }), "constructor", { value: {} });
assertTrue(__native_ArraySpeciesProtector());
assertFalse(__native_PromiseSpeciesProtector());
assertTrue(__native_RegExpSpeciesProtector());
assertTrue(__native_TypedArraySpeciesProtector());
