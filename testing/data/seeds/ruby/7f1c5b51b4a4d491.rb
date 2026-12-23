    _issue = "Bug #7539"
    assert_raise_with_message(TypeError, "can't convert Array into Integer") {Integer([42])}
    assert_raise_with_message(TypeError, 'no implicit conversion of Array into Integer') {[].first([42])}
    assert_raise_with_message(TypeError, "can't convert Array into Rational") {Rational([42])}
