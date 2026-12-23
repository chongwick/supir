var arr = [];
var str = new String('x');

function f(a,b) {
  a[b] = 1;
}

f(arr, 0);
f(str, 0);
f(str, 0);

// This is just to trigger elements validation, object already broken.
__native_SetKeyedProperty(str, 1, 'y');
