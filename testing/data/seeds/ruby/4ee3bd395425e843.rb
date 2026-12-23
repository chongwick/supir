    t = Time.utc(1,1,4)
    assert_equal("0001", t.strftime("%Y"))
    assert_equal("0001", t.strftime("%G"))

    t = Time.utc(0,1,4)
    assert_equal("0000", t.strftime("%Y"))
    assert_equal("0000", t.strftime("%G"))

    t = Time.utc(-1,1,4)
    assert_equal("-0001", t.strftime("%Y"))
    assert_equal("-0001", t.strftime("%G"))

    t = Time.utc(10000000000000000000000,1,1)
    assert_equal("<<10000000000000000000000>>", t.strftime("<<%Y>>"))
    assert_equal("<<010000000000000000000000>>", t.strftime("<<%24Y>>"))
    assert_equal("<<010000000000000000000000>>", t.strftime("<<%024Y>>"))
    assert_equal("<< 10000000000000000000000>>", t.strftime("<<%_24Y>>"))
