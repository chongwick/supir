    sep = File::SEPARATOR
    s = "foo" + sep + "bar" + sep + "baz"
    assert_equal(s, File.join("foo", "bar", "baz"))
    assert_equal(s, File.join(["foo", "bar", "baz"]))
    assert_equal(s, File.join("foo" + sep, "bar", sep + "baz"))
    assert_equal(s, File.join("foo" + sep, sep + "bar" + sep, sep + "baz"))

    o = Object.new
    def o.to_path; "foo"; end
    assert_equal(s, File.join(o, "bar", "baz"))

    s = sep + "foo"
    assert_equal(s, File.join(sep, s))
