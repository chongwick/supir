test_count_operation()
test_compound_assignment()

function f() {}
function test_count_operation()
{
  this.__defineSetter__('x', f);
  this.__defineGetter__('x', f);
  x = x++;
}

function test_compound_assignment()
{
  this.__defineSetter__('y', f);
  this.__defineGetter__('y', f);
  y += y;
}
