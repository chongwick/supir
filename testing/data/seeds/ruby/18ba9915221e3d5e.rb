    assert_equal(3, (1..3).reverse_each.size)
    assert_equal(3, (1..3.3).reverse_each.size)
    assert_raise(TypeError) { (1..nil).reverse_each.size }
    assert_raise(TypeError) { (1.1..3).reverse_each.size }
    assert_raise(TypeError) { (1.1..3.3).reverse_each.size }
    assert_raise(TypeError) { (1.1..nil).reverse_each.size }
    assert_equal(Float::INFINITY, (..3).reverse_each.size)
    assert_raise(TypeError) { (nil..3.3).reverse_each.size }
    assert_raise(TypeError) { (nil..nil).reverse_each.size }

    assert_equal(2, (1...3).reverse_each.size)
    assert_equal(3, (1...3.3).reverse_each.size)

    assert_equal(nil, ('a'..'z').reverse_each.size)
    assert_raise(TypeError) { ('a'..).reverse_each.size }
    assert_raise(TypeError) { (..'z').reverse_each.size }
