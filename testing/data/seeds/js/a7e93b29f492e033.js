(function(){
  var tmp = { x: 12 };
  with (tmp) { assertTrue(delete x); }
  assertFalse("x" in tmp);
})();
