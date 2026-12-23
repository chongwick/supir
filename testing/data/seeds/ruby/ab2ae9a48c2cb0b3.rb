    feature7877 = '[ruby-dev:47025] [Feature #7877]'
    leibniz = ->(n) {
      (0..Float::INFINITY).lazy.with_index.map {|i, j|
        raise IndexError, "limit exceeded (#{n})" unless j < n
        ((-1) ** j) / (2*i+1).to_f
      }.take(n).reduce(:+)
    }
    assert_nothing_raised(IndexError, feature7877) {
      assert_in_epsilon(Math::PI/4, leibniz[1000])
    }

    a = []
    ary = (0..Float::INFINITY).lazy.with_index(2) {|i, j| a << [i-1, j] }.take(2).to_a
    assert_equal([[-1, 2], [0, 3]], a)
    assert_equal([0, 1], ary)

    a = []
    ary = (0..Float::INFINITY).lazy.with_index(2, &->(i,j) { a << [i-1, j] }).take(2).to_a
    assert_equal([[-1, 2], [0, 3]], a)
    assert_equal([0, 1], ary)

    ary = (0..Float::INFINITY).lazy.with_index(2).map {|i, j| [i-1, j] }.take(2).to_a
    assert_equal([[-1, 2], [0, 3]], ary)

    ary = (0..Float::INFINITY).lazy.with_index(2).map(&->(i, j) { [i-1, j] }).take(2).to_a
    assert_equal([[-1, 2], [0, 3]], ary)

    ary = (0..Float::INFINITY).lazy.with_index(2).take(2).to_a
    assert_equal([[0, 2], [1, 3]], ary)

    ary = (0..Float::INFINITY).lazy.with_index.take(2).to_a
    assert_equal([[0, 0], [1, 1]], ary)

    ary = 100.times.lazy.take(0).each_with_index.to_a
    assert_equal([], ary)

    ary = []
    3.times.lazy.each_with_index { |*a| ary << a }
    assert_equal([[0, 0], [1, 1], [2, 2]], ary)
