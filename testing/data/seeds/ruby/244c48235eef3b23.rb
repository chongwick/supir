    s = "abc"
    s.split("b", 1).map(&:upcase!)
    assert_equal("abc", s)
