assertThrows(() => {
  let re = new RegExp("(?=(a))" + "(?:a|b)".repeat(100000));
  re.exec("a");
}, SyntaxError, /Stack overflow/);
