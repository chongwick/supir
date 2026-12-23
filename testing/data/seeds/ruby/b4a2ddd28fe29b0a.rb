    assert_raise ArgumentError do
      RubyVM::Shape.of(true)
    end
    assert_raise ArgumentError do
      RubyVM::Shape.of(false)
    end
    assert_raise ArgumentError do
      RubyVM::Shape.of(nil)
    end
    assert_raise ArgumentError do
      RubyVM::Shape.of(0)
    end
    # 32-bit platforms don't have flonums or static symbols as special
    # constants
    # TODO(max): Add ArgumentError tests for symbol and flonum, skipping if
    # RUBY_PLATFORM =~ /i686/
