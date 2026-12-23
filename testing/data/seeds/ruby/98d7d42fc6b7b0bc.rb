    t = Time.at(946684800, 123456.789)
    assert_equal("946684800", t.strftime("%s"))
    assert_equal("946684800", t.utc.strftime("%s"))

    t = Time.at(10000000000000000000000)
    assert_equal("<<10000000000000000000000>>", t.strftime("<<%s>>"))
    assert_equal("<<010000000000000000000000>>", t.strftime("<<%24s>>"))
    assert_equal("<<010000000000000000000000>>", t.strftime("<<%024s>>"))
    assert_equal("<< 10000000000000000000000>>", t.strftime("<<%_24s>>"))
