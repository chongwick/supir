const long_string = "abcdefghijklmnopqrstuvwxyz";
let slice0 = __native_ConstructSlicedString(long_string, 1);
let slice1 = __native_ConstructSlicedString(long_string, 2);
let re = /a/g;
slice0.match(re);
__native_CollectGarbage("");
slice1.match(re);
