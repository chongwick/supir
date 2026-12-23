  def foo(s)
    s.send(:foo=, 7)
  end

  S = Struct.new(:foo)
  foo(S.new) # compile the .send path on a non-frozen receiver
  foo(S.new)
  frozen = S.new(1).freeze
  begin
    foo(frozen)
    :bad
  rescue FrozenError
    :ok
  end
