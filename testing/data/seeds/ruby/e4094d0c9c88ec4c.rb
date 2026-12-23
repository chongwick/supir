    array_like = Object.new
    def array_like.to_ary
      [:a, :b]
    end

    zip = (1..3).lazy.zip(array_like, 10..12)
    expected = [[1, :a, 10], [2, :b, 11], [3, nil, 12]]
    assert_equal(expected, zip.force)
    assert_equal(expected, zip.force)
