    m = method(:itself)
    m.define_singleton_method(:foo) { :bar }
    assert_equal(:bar, m.foo)
    assert_raise(NoMethodError) { m.dup.foo }
