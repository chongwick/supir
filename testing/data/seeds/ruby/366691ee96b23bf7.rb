    str = "str"
    str.freeze
    assert_raise(FrozenError) { str.instance_variable_set(:@a, 1) }
