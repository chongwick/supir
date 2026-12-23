    assert_raise(ZeroDivisionError) {"1/0".to_r}
    assert_raise(ZeroDivisionError) {Rational("1/0")}
