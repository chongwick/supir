    m = /(?<y>\d{4})(?<m>\d{2})(?<d>\d{2})/.match("20260308")
    assert_equal(2026,     m.integer_at("y"))
    assert_equal(3,        m.integer_at("m"))
    assert_equal(8,        m.integer_at("d"))
