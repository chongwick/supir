  def foo(a, b = 2) = [a, b]
  def bar = foo(1) + foo(3, 4)
  bar
