    m = /(\d{4})(\d{2})(\d{2})/.match("20260308")
    assert_equal(20260308, m.integer_at(0))
    assert_equal(2026,     m.integer_at(1))
    assert_equal(3,        m.integer_at(2))
    assert_equal(8,        m.integer_at(3))
    assert_equal(nil,      m.integer_at(4))
    assert_equal(8,        m.integer_at(-1))
    assert_equal(3,        m.integer_at(-2))
    assert_equal(2026,     m.integer_at(-3))
    assert_equal(nil,      m.integer_at(-4))

    re = /[a-z]+|(\d+)/
    assert_equal(123, re.match("123").integer_at(1))
    assert_equal(nil, re.match("abc").integer_at(1))

    # A matched capture without digits is 0, like String#to_i
    assert_equal(0, /(\w+)/.match("foo").integer_at(1))
    assert_equal(0, /(\d*)/.match("foo").integer_at(1))
    assert_equal(0, /(\w+)/.match("_1").integer_at(1))
    assert_equal(0, /(\w+)/.match("0x").integer_at(1, 0))
