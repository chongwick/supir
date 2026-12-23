(function(a = 0){
  var x;  // allocated in a var block, due to use of default parameter
  (function() { return !x })();
})();

(function({a}){
  var x;  // allocated in a var block, due to use of parameter destructuring
  (function() { return !x })();
})({});

(function(...a){
  var x;  // allocated in a var block, due to use of rest parameter
  (function() { return !x })();
})();
