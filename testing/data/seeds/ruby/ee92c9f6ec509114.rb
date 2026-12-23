  def foo(s)
    x = (s.foo = 42)
    x
  end

  S = Struct.new(:foo)
  foo(S.new)
  foo(S.new)
