var ones = eval("[" + Array(12 * 1024).join("1,") + 1 + "]")

var sum = 0;
for (var i = 0; i < ones.length; i++) {
    sum += ones[i];
}
