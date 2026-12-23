    assert_equal(2, (1..2).max)
    assert_equal(nil, (2..1).max)
    assert_equal(1, (1...2).max)
    assert_raise(RangeError) { (1..).max }
    assert_raise(RangeError) { (1...).max }

    assert_equal(2.0, (1.0..2.0).max)
    assert_equal(nil, (2.0..1.0).max)
    assert_raise(TypeError) { (1.0...2.0).max }
    assert_raise(TypeError) { (1...1.5).max }
    assert_raise(TypeError) { (1.5...2).max }

    assert_equal(-0x80000002, ((-0x80000002)...(-0x80000001)).max)

    assert_equal(0, (0..0).max)
    assert_equal(nil, (0...0).max)

    assert_equal([10,9,8], (0..10).max(3))
    assert_equal([9,8,7], (0...10).max(3))
    assert_equal([10,9,8], (..10).max(3))
    assert_equal([9,8,7], (...10).max(3))
    assert_raise(RangeError) { (1..).max(3) }
    assert_raise(RangeError) { (1...).max(3) }

    assert_raise(RangeError) { (..0).min {|a, b| a <=> b } }

    assert_equal(2, (..2).max)
    assert_equal(1, (...2).max)
    assert_raise(TypeError) { (...2.0).max }

    assert_equal(Float::INFINITY, (1..Float::INFINITY).max)
    assert_nil((1..-Float::INFINITY).max)
