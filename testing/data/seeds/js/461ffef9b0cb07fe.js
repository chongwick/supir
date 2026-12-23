function test() {
 var s2 = "s2";
 for (var i = 0; i < 2; i++) {
   // Crashes in round i==1 with IllegalAccess in %StringAdd(x,y)
   var res = 1 + s2;
   s2 = 2;
 }
}

// Crash does not occur when code is run at the top level.
test();
