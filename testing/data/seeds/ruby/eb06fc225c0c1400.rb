  def foo(a, b) = a + b
  def bar(...) = foo(...)
  bar(1, 2)
  bar(1, 2)
  begin
    bar(1, 2, 3)
    "ng"
  rescue ArgumentError
    "ok"
  end
