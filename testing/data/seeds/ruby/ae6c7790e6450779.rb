  def foo(s)
    s.send(:foo=, 7)
  end

  S = Struct.new(:foo)
  s = S.new
  foo(s)
  s = S.new
  foo(s)
  s.foo
