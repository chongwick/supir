    m = Module.new.freeze
    assert_predicate(m.singleton_class, :frozen?)
    assert_raise(FrozenError) {m.singleton_class.instance_variable_set(:@a, 1)}
