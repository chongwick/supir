    1 => a
    assert_equal 1, a
    assert_raise(NoMatchingPatternError) do
      {a: 1} => {a: 0}
    end

    [1, 2] => a, b
    assert_equal 1, a
    assert_equal 2, b

    {a: 1} => a:
    assert_equal 1, a

    assert_equal true, (1 in 1)
    assert_equal false, (1 in 2)
