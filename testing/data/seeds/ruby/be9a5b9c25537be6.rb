    ary = [1, 2, 3].to_enum.lazy.zip([:a, :b, :c]).map(&:last).to_a
    assert_equal([:a, :b, :c], ary)
