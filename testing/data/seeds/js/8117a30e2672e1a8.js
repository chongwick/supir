var str = "[1]";
for (var i = 0; i < 10000; i++) {
  str = "[1," + str + "]";
}

// Make sure we don't overflow on very deeply nested JSON objects.
JSON.parse(str);
