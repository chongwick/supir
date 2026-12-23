var str = "something different";
//CHECK#1
function f1(){
  arguments.length = str;
  return arguments;
}

try{
  if(f1().length !== str){
    throw new Test262Error("#1: A property length have attribute { ReadOnly }");
  }
}
catch(e){
  throw new Test262Error("#1: arguments object don't exists");
}

//CHECK#2
var f2 = function(){
    arguments.length = str;
    return arguments;
  };
try{
  if(f2().length !== str){
    throw new Test262Error("#2: A property length have attribute { ReadOnly }");
  }
}
catch(e){
  throw new Test262Error("#2: arguments object don't exists");
}
