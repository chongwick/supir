"use strict";
var arr = [];
arr[4] = "Item 4";
arr[8] = "Item 8";
var arr2 = [".", "!", "?"];
assertEquals(
    [, , , , 'Item 4', , , , 'Item 8', '.', '!', '?'], arr.concat(arr2));
