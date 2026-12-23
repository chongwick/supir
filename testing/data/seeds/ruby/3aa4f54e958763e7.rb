  def foo(a, &block) = [a, block.call]
  def bar = foo(1) { 2 }
  bar
