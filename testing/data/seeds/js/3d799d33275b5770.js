const fastProps = { key: "abc", ref: 1234, a: 10, b: 20, c: 30, d: 40, e: 50 };

const { key, ref, ...normalizedFastProps } = fastProps;

// Deconstructing will goto runtime, call
// Runtime:: kCopyDataPropertiesWithExcludedPropertiesOnStack.
// Add a large index to force dictionary elements.
const slowProps = { [2**30] : 10};
assertTrue(__native_HasDictionaryElements(slowProps));
const { ...normalizedSlowProps } = slowProps;
