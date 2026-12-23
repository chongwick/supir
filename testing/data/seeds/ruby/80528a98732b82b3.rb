    klass = Class.new.freeze
    assert_predicate(klass.singleton_class, :frozen?)
    assert_raise(FrozenError) {klass.singleton_class.instance_variable_set(:@a, 1)}

    copy = Class.new.freeze.clone
    assert_predicate(copy, :frozen?)
    assert_predicate(copy.singleton_class, :frozen?)
    assert_raise(FrozenError) {copy.instance_variable_set(:@a, 1)}
