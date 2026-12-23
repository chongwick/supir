  def foo(s)
    s.foo = 123
  end

  S = Struct.new(:foo)
  foo(S.new(1)) # compile the inline store on a non-frozen receiver
  foo(S.new(2))
  frozen = S.new(3).freeze
  begin
    foo(frozen)
    :bad
  rescue FrozenError
    :ok
  end
