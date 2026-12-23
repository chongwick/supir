    message_pattern = /is not an implicit parameter/
    assert_raise_with_message(NameError, message_pattern) { binding.implicit_parameter_defined?(:foo) }
    assert_raise_with_message(NameError, message_pattern) { binding.implicit_parameter_get(:foo) }
    assert_raise_with_message(NameError, message_pattern) { binding.implicit_parameter_defined?("wrong_implicit_parameter_name_#{rand(10000)}") }
    assert_raise_with_message(NameError, message_pattern) { binding.implicit_parameter_get("wrong_implicit_parameter_name_#{rand(10000)}") }
