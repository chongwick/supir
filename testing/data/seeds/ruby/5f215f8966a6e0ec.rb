    h = Hash.new('world')
    assert_equal("hello world", "hello %{location}" % h)
    assert_equal("hello world", "hello %<location>s" % h)
