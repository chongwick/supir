function no_parameters_and_non_lexical_arguments() {
  assertEquals(typeof arguments, 'object');
  var arguments;
}
no_parameters_and_non_lexical_arguments()

// according to https://tc39.es/ecma262/#sec-functiondeclarationinstantiation step 8,
// hasParameterExpressions is false, and according to step 15-18,
// argumentsObjectNeeded is true, according to step 28,
// var declared arguments should bind to arguments exotic object
function destructuring_parameters_and_non_lexical_arguments([_]) {
  assertEquals(typeof arguments, 'object');
  var arguments;
}
destructuring_parameters_and_non_lexical_arguments([])

// according to https://tc39.es/ecma262/#sec-functiondeclarationinstantiation step 8,
// hasParameterExpressions is false, and according to step 15-18,
// argumentsObjectNeeded is true, according to step 28,
// var declared arguments should bind to arguments exotic object
function rest_parameters_and_non_lexical_arguments(..._) {
  assertEquals(typeof arguments, 'object');
  var arguments;
}
rest_parameters_and_non_lexical_arguments()

// according to https://tc39.es/ecma262/#sec-functiondeclarationinstantiation step 8,
// hasParameterExpressions is true, and according to step 15-18,
// argumentsObjectNeeded is true, according to step 28,
// var declared arguments should bind to arguments exotic object
function initializer_parameters_and_non_lexical_arguments(_ = 0) {
  assertEquals(typeof arguments, 'object');
  var arguments;
}
initializer_parameters_and_non_lexical_arguments()

// according to https://tc39.es/ecma262/#sec-functiondeclarationinstantiation step 8,
// hasParameterExpressions is true, and according to step 15-18,
// and argumentsObjectNeeded is true, according to step 34, should
// throw because access to let declared arguments
function initializer_parameters_and_lexical_arguments(_ = 0) {
  return typeof arguments;
  let arguments;
}

assertThrows(initializer_parameters_and_lexical_arguments);

// according to https://tc39.es/ecma262/#sec-functiondeclarationinstantiation step 8,
// hasParameterExpressions is false, and according to step 15-18,
// argumentsObjectNeeded is false, according to step 34,
// should throw because access to let declared arguments
function simple_parameters_and_lexical_arguments(_) {
  return typeof arguments;
  let arguments;
}

assertThrows(simple_parameters_and_lexical_arguments);
