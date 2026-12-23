    m = /(?<x>b..)/.match("foobarbaz")
    assert_equal([3, 6], m.byteoffset("x"))
    assert_equal(3, m.begin("x"))
    assert_equal(6, m.end("x"))
    assert_raise(IndexError) { m.byteoffset("y") }
    assert_raise(IndexError) { m.byteoffset(2) }
    assert_raise(IndexError) { m.begin(2) }
    assert_raise(IndexError) { m.end(2) }
    assert_raise(IndexError) { m.bytebegin(2) }
    assert_raise(IndexError) { m.byteend(2) }

    m = /(?<x>q..)?/.match("foobarbaz")
    assert_equal([nil, nil], m.byteoffset("x"))
    assert_equal(nil, m.begin("x"))
    assert_equal(nil, m.end("x"))
    assert_equal(nil, m.bytebegin("x"))
    assert_equal(nil, m.byteend("x"))

    m = /\A\u3042(.)(.)?(.)\z/.match("\u3042\u3043\u3044")
    assert_equal([3, 6], m.byteoffset(1))
    assert_equal(3, m.bytebegin(1))
    assert_equal(6, m.byteend(1))
    assert_equal([nil, nil], m.byteoffset(2))
    assert_equal(nil, m.bytebegin(2))
    assert_equal(nil, m.byteend(2))
    assert_equal([6, 9], m.byteoffset(3))
    assert_equal(6, m.bytebegin(3))
    assert_equal(9, m.byteend(3))
