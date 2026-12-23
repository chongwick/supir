    c = Complex(0)
    c2 = Complex(0)
    c3 = Complex(1)

    assert_operator(c, :eql?, c2)
    assert_not_operator(c, :eql?, c3)

    assert_not_operator(c, :eql?, 0)
