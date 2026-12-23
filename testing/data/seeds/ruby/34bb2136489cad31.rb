    assert_equal([2, 3.5], 11.5.divmod(4))
    assert_equal([-3, -0.5], 11.5.divmod(-4))
    assert_equal([-3, 0.5], (-11.5).divmod(4))
    assert_equal([2, -3.5], (-11.5).divmod(-4))
    assert_raise(FloatDomainError) { Float::NAN.divmod(2) }
    assert_raise(FloatDomainError) { Float::INFINITY.divmod(2) }
