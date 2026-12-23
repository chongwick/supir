    key = "a".freeze
    h = {key => 100}
    assert_equal(100, h['a'])
    assert_same(key, *h.keys)
