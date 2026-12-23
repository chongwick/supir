(function () {
  var strNum = 170;
  var base = strNum / 16;
  var rem = strNum % 16;
  var base = base - (rem / 16);  // base is now HeapNumber with valid Smi value.

  switch(base) {
    case 10: return "A";  // Expected result.
    case 11: return "B";
    case 12: return "C";
    case 13: return "D";
    case 14: return "E";
    case 15: return "F";  // Enough cases to trigger fast-case Smi switch.
  };
  fail("case 10", "Default case", "Heap number not recognized as Smi value");
})();
