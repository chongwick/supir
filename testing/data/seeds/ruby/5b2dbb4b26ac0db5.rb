    assert_equal(2, 11.5.div(4))
    assert_equal(-3, 11.5.div(-4))
    assert_equal(-3, (-11.5).div(4))
    assert_equal(2, (-11.5).div(-4))
    assert_raise(FloatDomainError) { 11.5.div(Float::NAN).nan? }
    assert_raise(FloatDomainError) { Float::NAN.div(2).nan? }
    assert_raise(FloatDomainError) { Float::NAN.div(11.5).nan? }
