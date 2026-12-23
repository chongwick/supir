    c = Rational(1)
    assert_predicate(c, :frozen?)
    assert_instance_of(String, c.to_s)
