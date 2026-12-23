    h = {a: 1, b: 2, c: 3}
    visited = []
    h.each do |k, v|
      visited << [k, v]
      h.delete(:a) if k == :a
      h.freeze if k == :b
    end
    assert_predicate(h, :frozen?)
    assert_equal([[:a, 1], [:b, 2], [:c, 3]], visited)
    assert_equal({b: 2, c: 3}, h)

    h = {a: 1, b: 2}
    visited = []
    h.each do |k, v|
      visited << [k, v]
      if k == :a
        h.delete(:a)
        h.freeze
      end
    end
    assert_predicate(h, :frozen?)
    assert_equal([[:a, 1], [:b, 2]], visited)
    assert_equal({b: 2}, h)

    h = {a: 1, b: 2, c: 3}
    h.merge!(b: 20) do |k, v1, v2|
      h.delete(:a)
      h.freeze
      v1
    end
    assert_predicate(h, :frozen?)
    assert_equal({b: 2, c: 3}, h)
