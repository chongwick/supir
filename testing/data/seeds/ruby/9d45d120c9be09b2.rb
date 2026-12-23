    assert_nil(Complex(5, 1) <=> Complex(2))
    assert_nil(5 <=> Complex(2, 1))

    assert_equal(1, Complex(5) <=> Complex(2))
    assert_equal(-1, Complex(2) <=> Complex(3))
    assert_equal(0, Complex(2) <=> Complex(2))

    assert_equal(1, Complex(5) <=> 2)
    assert_equal(-1, Complex(2) <=> 3)
    assert_equal(0, Complex(2) <=> 2)
