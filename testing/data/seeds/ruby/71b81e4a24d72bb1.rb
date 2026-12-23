    assert_equal(12.0, 12.5.round(half: :even))
    assert_equal(14.0, 13.5.round(half: :even))

    assert_equal(2.2, 2.15.round(1, half: :even))
    assert_equal(2.2, 2.25.round(1, half: :even))
    assert_equal(2.4, 2.35.round(1, half: :even))

    assert_equal(-2.2, -2.15.round(1, half: :even))
    assert_equal(-2.2, -2.25.round(1, half: :even))
    assert_equal(-2.4, -2.35.round(1, half: :even))

    assert_equal(7.1364, 7.13645.round(4, half: :even))
    assert_equal(7.1365, 7.1364501.round(4, half: :even))
    assert_equal(7.1364, 7.1364499.round(4, half: :even))

    assert_equal(-7.1364, -7.13645.round(4, half: :even))
    assert_equal(-7.1365, -7.1364501.round(4, half: :even))
    assert_equal(-7.1364, -7.1364499.round(4, half: :even))
