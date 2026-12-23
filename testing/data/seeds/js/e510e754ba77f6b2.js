function func() {
  return;
}

function asm_func() {
  "use asm";
  function f(){}
  return {f:f};
}

function failed_asm_func() {
  "use asm";
  // This should fail validation
  [x,y,z] = [1,2,3];
  return;
}

func();
asm_func();
failed_asm_func();
