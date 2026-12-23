    assert_equal(16, /\s{0,5}(^end)/ =~ "def foo; bar end\nend\n")
    assert_equal(11, /(?:\r?\n){0,2}(^--)/ =~ "aaaaaaaa --\n--\n")
    assert_equal(24, / {0,4}(^abc)/ =~ ("x" * 20) + "abc\nabc\n")
    assert_equal(24, /\b.{0,3}(^abc)/ =~ ("x" * 20) + "abc\nabc\n")
