    e = Exception.new

    e.set_backtrace("foo")
    assert_equal(["foo"], e.backtrace)

    e.set_backtrace(%w(foo bar baz))
    assert_equal(%w(foo bar baz), e.backtrace)

    assert_raise(TypeError) { e.set_backtrace(1) }
    assert_raise(TypeError) { e.set_backtrace([1]) }

    error = assert_raise(TypeError) do
      e.set_backtrace(caller_locations(1, 1) + ["foo"])
    end
    assert_include error.message, "backtrace must be an Array of String or an Array of Thread::Backtrace::Location"

    error = assert_raise(TypeError) do
      e.set_backtrace(["foo"] + caller_locations(1, 1))
    end
    assert_include error.message, "backtrace must be an Array of String or an Array of Thread::Backtrace::Location"
