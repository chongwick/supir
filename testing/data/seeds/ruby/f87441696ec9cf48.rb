  def foo(s)
    s.a = nil
    s.b = false
    s.c = true
  end

  S = Struct.new(:a, :b, :c)
  s = S.new(1, 2, 3)
  foo(s)
  s = S.new(1, 2, 3)
  foo(s)
  [s.a, s.b, s.c]
