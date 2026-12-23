  def baz(a, b, c, d); [a, b, c, d]; end
  def bar(...); baz(1, ...); end
  def foo(...); bar(2, ...); end
  foo(3, 4)
