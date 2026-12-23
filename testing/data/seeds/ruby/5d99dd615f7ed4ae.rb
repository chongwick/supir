    a = []
    assert_equal(1, 1.upto(3) {|x| a << x })
    assert_equal([1, 2, 3], a)

    a = []
    assert_equal(1, 1.upto(0) {|x| a << x })
    assert_equal([], a)

    y = 2**30 - 1
    a = []
    assert_equal(y, y.upto(y+2) {|x| a << x })
    assert_equal([y, y+1, y+2], a)

    a = []
    1.upto(Float::NAN) {|x| a << x; break if a.size == 3 }
    assert_equal([1, 2, 3], a)
