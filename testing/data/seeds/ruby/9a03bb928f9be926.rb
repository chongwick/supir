    b = proc { :foo }
    assert_equal(:foo, b.curry[])
