    assert_equal(//i, Regexp.new("", "i"))
    assert_equal(//m, Regexp.new("", "m"))
    assert_equal(//x, Regexp.new("", "x"))
    assert_equal(//imx, Regexp.new("", "imx"))
    assert_equal(//, Regexp.new("", ""))
    assert_equal(//imx, Regexp.new("", "mimix"))

    assert_raise(ArgumentError) { Regexp.new("", "e") }
    assert_raise(ArgumentError) { Regexp.new("", "n") }
    assert_raise(ArgumentError) { Regexp.new("", "s") }
    assert_raise(ArgumentError) { Regexp.new("", "u") }
    assert_raise(ArgumentError) { Regexp.new("", "o") }
    assert_raise(ArgumentError) { Regexp.new("", "j") }
    assert_raise(ArgumentError) { Regexp.new("", "xmen") }
