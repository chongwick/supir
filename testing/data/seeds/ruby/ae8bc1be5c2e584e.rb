    m = /foo.+/.match("foobarbaz")
    assert_equal([], m.deconstruct)

    m = /(foo).+(baz)/.match("foobarbaz")
    assert_equal(["foo", "baz"], m.deconstruct)

    m = /(...)(...)(...)(...)?/.match("foobarbaz")
    assert_equal(["foo", "bar", "baz", nil], m.deconstruct)
