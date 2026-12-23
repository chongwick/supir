    assert_raise_with_message(ArgumentError, "string contains null byte") {eval("1", nil, "a\0b.rb")}
    assert_raise_with_message(ArgumentError, "string contains null byte") {binding.eval("1", "a\0b.rb")}
    assert_raise_with_message(ArgumentError, "invalid source encoding") {eval("1".encode("UTF-16LE"), nil, "a\0b.rb")}
