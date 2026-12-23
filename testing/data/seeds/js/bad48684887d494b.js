function f() {
  return function(){ return 0; }();
}

function g() {
  function h() {
    return function(){ return 0; }();
  }
  return h();
}

f();

g();

0, function(){}();

(function(){ 0, function(){}(); })();

0, function(){ (function(){ 0, function(){}(); })(); }();
