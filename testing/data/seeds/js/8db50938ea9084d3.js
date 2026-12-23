function foo() {
  // The bytecode should have an ObjectBoilerplateDescription where the value is
  // not necessarily an internalized string.
  return {value: "abc" + "def"};
}

// Make sure "abcdef" already exists as an internalized string.
__native_InternalizeString("abcdef");

// Get the string out of the object, which should be the same string that is in
// the ObjectBoilerplateDescription.
let string = foo().value;

// Internalizing this string should now create a ThinString.
__native_InternalizeString(string);

// Heap verification should be ok with this.
gc();
