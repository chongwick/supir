    assert_equal(1.100, 1.111.round(1))
    assert_equal(1.110, 1.111.round(2))
    assert_equal(11110.0, 11111.1.round(-1))
    assert_equal(11100.0, 11111.1.round(-2))
    assert_equal(-1.100, -1.111.round(1))
    assert_equal(-1.110, -1.111.round(2))
    assert_equal(-11110.0, -11111.1.round(-1))
    assert_equal(-11100.0, -11111.1.round(-2))
    assert_equal(0, 11111.1.round(-5))

    assert_equal(10**300, 1.1e300.round(-300))
    assert_equal(-10**300, -1.1e300.round(-300))
    assert_equal(1.0e-300, 1.1e-300.round(300))
    assert_equal(-1.0e-300, -1.1e-300.round(300))

    bug5227 = '[ruby-core:39093]'
    assert_equal(42.0, 42.0.round(308), bug5227)
    assert_equal(1.0e307, 1.0e307.round(2), bug5227)

    assert_raise(TypeError) {1.0.round("4")}
    assert_raise(TypeError) {1.0.round(nil)}
    def (prec = Object.new).to_int; 2; end
    assert_equal(1.0, 0.998.round(prec))

    assert_equal(+5.02, +5.015.round(2))
    assert_equal(-5.02, -5.015.round(2))
    assert_equal(+1.26, +1.255.round(2))
    assert_equal(-1.26, -1.255.round(2))
