function TestCreateString(n)
{
  var l = n * 1;
  var r = 'r';
  while (r.length < n)
  {
    r = r + r;
  }
  return r;
}

assertEquals("r", TestCreateString(1));
assertEquals("rr", TestCreateString(2));
assertEquals("rrrr", TestCreateString(3));
assertEquals("rrrrrrrr", TestCreateString(6));
