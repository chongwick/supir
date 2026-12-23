    str = "str"
    str.singleton_class
    str.freeze
    assert_raise_with_message(FrozenError, "can't modify frozen String: \"str\"") { str.instance_variable_set(:@a, 1) }
