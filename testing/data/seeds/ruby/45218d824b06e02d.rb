    out = []

    e = (1..Float::INFINITY).lazy
                            .tap_each { |x| out << x }
                            .select(&:even?)
                            .first(5)

    assert_equal([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], out)
    assert_equal([2, 4, 6, 8, 10], e)
