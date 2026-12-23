const re = /((a|b)(c|d)(e|f)(g|h))*i/;
assertThrows(() => re.exec("abcdefgh".repeat(100)));
assertThrows(() => re.exec("abcdefgh".repeat(100)));
