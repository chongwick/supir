    obj = Object.new
    obj.freeze
    assert_raise(FrozenError) { obj.instance_variable_set(:@a, 1) }
