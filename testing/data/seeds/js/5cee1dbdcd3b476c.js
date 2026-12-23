var p_inf=+Infinity;
var inf=Infinity;

//CHECK #1
if (p_inf!==Number.POSITIVE_INFINITY){
  throw new Test262Error('#1: +Infinity is the same as Number.POSITIVE_INFINITY');
}

//CHECK #2
if (inf!==Number.POSITIVE_INFINITY){
  throw new Test262Error('#2: Infinity is the same as Number.POSITIVE_INFINITY');
}
