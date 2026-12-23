    obj = Object.new
    obj.instance_variable_set(:@a, 1)
    obj.freeze
    assert_raise(FrozenError) { obj.instance_variable_set(:@b, 1) }
