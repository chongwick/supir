function Regular() {
  this[0] = 0;
  this[1] = 1;
}


function foo() {
  var descElementNonWritable = { value: 'foofoo', writable: false };
  for (var i = 0; i < 1000; i++) {
    var regular = new Regular();
    Object.defineProperty(regular, '1', descElementNonWritable);
  }
}

foo();
