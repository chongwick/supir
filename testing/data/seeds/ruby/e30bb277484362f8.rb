    c = Complex(1)

    assert_not_predicate(c, :integer?)
    assert_not_predicate(c, :real?)

    assert_predicate(Complex(0), :zero?)
    assert_predicate(Complex(0,0), :zero?)
    assert_not_predicate(Complex(1,0), :zero?)
    assert_not_predicate(Complex(0,1), :zero?)
    assert_not_predicate(Complex(1,1), :zero?)

    assert_equal(nil, Complex(0).nonzero?)
    assert_equal(nil, Complex(0,0).nonzero?)
    assert_equal(Complex(1,0), Complex(1,0).nonzero?)
    assert_equal(Complex(0,1), Complex(0,1).nonzero?)
    assert_equal(Complex(1,1), Complex(1,1).nonzero?)
