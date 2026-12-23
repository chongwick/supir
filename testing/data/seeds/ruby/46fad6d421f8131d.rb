    assert_raise(TypeError) {
      (Rational(-1,2)..Rational(9,4)).bsearch
    }
