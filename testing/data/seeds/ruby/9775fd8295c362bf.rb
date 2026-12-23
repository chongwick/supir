    array_like = Object.new
    def array_like.to_ary
      [:a, :b]
    end
    def array_like.each
      yield :c
      yield :d
    end

    assert_equal([[1, :a, 10], [2, :b, 11]],
                 (1..2).lazy.zip(array_like, 10..11).force)
