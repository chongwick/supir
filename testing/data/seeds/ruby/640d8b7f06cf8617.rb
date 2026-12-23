    m = method(:itself)
    m.define_singleton_method(:foo) { :bar }
    assert_equal(:bar, m.foo)
    assert_equal(:bar, m.clone.foo)
