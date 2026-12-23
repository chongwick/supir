function h() {
  var i = 3, j = 0;
  while(--i >= 0) {
    var x = i & 1;
    if(x > 0) {
      continue;
    }
    j++;
  }
  return j;
}

assertEquals(2, h());
