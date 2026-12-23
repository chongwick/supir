const pre = "(?:(?:" + "a".repeat(5461) + "){2}){3}";
const re = new RegExp("(?<=bb" + pre + ")c");
assertThrows(() => re.exec());
