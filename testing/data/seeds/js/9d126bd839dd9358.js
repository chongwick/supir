var throw_type_error = Object
                           .getOwnPropertyDescriptor(
                               function() {
                                 'use strict';
                               }.__proto__,
                               'caller')
                           .get;

function create_initial_map() {
  this instanceof throw_type_error;
};
__native_PrepareFunctionForOptimization(create_initial_map);
__native_OptimizeFunctionOnNextCall(create_initial_map);
assertThrows(create_initial_map);

function test() {
  new throw_type_error();
};
__native_PrepareFunctionForOptimization(test);
__native_OptimizeFunctionOnNextCall(test);
assertThrows(test);
