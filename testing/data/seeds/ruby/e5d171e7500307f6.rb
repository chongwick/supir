    assert_operator(0.method(:<), :===, 5)
    assert_not_operator(0.method(:<), :===, -5)
