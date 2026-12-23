{
  let x = undefined;
  x ??= function() {};

  assertEquals(x.name, "x");
}


{
  let y = false;
  y ||= function() {};

  assertEquals(y.name, "y");
}

{
  let z = true;
  z &&= function() {};

  assertEquals(z.name, "z");
}
