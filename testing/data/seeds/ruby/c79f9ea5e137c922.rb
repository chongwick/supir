    a = []
    a << a
    assert_raise(ArgumentError) { a.flatten }
    b = [1]; c = [2, b]; b << c
    assert_raise(ArgumentError) { b.flatten }

    assert_equal([1, 2, b], b.flatten(1))
    assert_equal([1, 2, 1, 2, 1, c], b.flatten(4))
