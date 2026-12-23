A = {}
A.i = [];
A.i.push(function () { });
A.i.push(function () { });

function f (event) {
 for(var i = 0, j = A.i.length; i < j; ++i)
   A.i[i]();
}

f(null);
