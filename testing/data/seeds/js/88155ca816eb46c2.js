for (var repetitions = 0; repetitions < 20; repetitions++) {
  var stride = 500;
  var array = [];
  for (var i = 0; i < 1000; i++) {
    array[i * stride] = i;
  }
}
