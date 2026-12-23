    enum = (1..5).reverse_each
    assert_equal 5, enum.size

    a = []
    enum.each {|x| a << x }
    assert_equal [5, 4, 3, 2, 1], a
