var results = [];
for (var k = 0; k < 60000; k++) {
  if ((k%10000) == 0) results.length = 0;
  results.push({});
}
