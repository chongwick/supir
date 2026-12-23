assertTrue(__native_IsConcatSpreadableProtector());
Object.defineProperty(Array, Symbol.isConcatSpreadable, { value: false });
assertFalse(__native_IsConcatSpreadableProtector());
