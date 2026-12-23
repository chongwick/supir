    s = ENV.size
    ENV["test"] = "foo"
    assert_equal(s + 1, ENV.size)
