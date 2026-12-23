    assert_equal("3" * 1000, Time.at(Rational(1, 3)).strftime("%1000N"))
    assert_equal("6" * 1000, Time.at(Rational(-1, 3)).strftime("%1000N"))
    assert_equal("0" * 999 + "1", Time.at(Rational(1, 10**1000)).strftime("%1000N"))
