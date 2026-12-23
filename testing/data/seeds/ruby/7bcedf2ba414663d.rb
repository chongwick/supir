    obj = Object.new.freeze
    e = assert_raise(FrozenError) {def obj.foo; end}
    assert_same(obj, e.receiver)
    e = assert_raise(FrozenError) {obj.singleton_class.const_set(:A, 2)}
    assert_same(obj.singleton_class, e.receiver)
