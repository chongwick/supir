    str = "str"
    str.instance_variable_set(:@a, 1)
    str.freeze
    assert_raise(FrozenError) { str.instance_variable_set(:@b, 1) }
