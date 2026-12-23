    key = "a"
    h = {key => 100}
    key.upcase!
    assert_equal(100, h['a'])
