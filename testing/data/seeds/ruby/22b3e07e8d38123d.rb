    e = RuntimeError.new("message")
    assert_equal("message (RuntimeError)", e.detailed_message)
    assert_equal("\e[1mmessage (\e[1;4mRuntimeError\e[m\e[1m)\e[m", e.detailed_message(highlight: true))

    e = RuntimeError.new("foo\nbar\nbaz")
    assert_equal("foo (RuntimeError)\nbar\nbaz", e.detailed_message)
    assert_equal("\e[1mfoo (\e[1;4mRuntimeError\e[m\e[1m)\e[m\n\e[1mbar\e[m\n\e[1mbaz\e[m", e.detailed_message(highlight: true))

    e = RuntimeError.new("")
    assert_equal("unhandled exception", e.detailed_message)
    assert_equal("\e[1;4munhandled exception\e[m", e.detailed_message(highlight: true))

    e = RuntimeError.new
    assert_equal("RuntimeError (RuntimeError)", e.detailed_message)
    assert_equal("\e[1mRuntimeError (\e[1;4mRuntimeError\e[m\e[1m)\e[m", e.detailed_message(highlight: true))
