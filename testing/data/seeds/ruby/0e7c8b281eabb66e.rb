    a = [0]
    assert_raise(IndexError) { a[-2, 0] = nil }
