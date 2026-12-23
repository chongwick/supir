    assert_raise_with_message(TypeError, /exception/) do
      raise "foo", cause: 1
    end;
