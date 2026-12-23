    u = (1..Float::INFINITY).lazy.uniq do |x|
      raise "too big" if x > 10000
      (x**2) % 10
    end
    assert_equal([1, 2, 3, 4, 5, 10], u.first(6))
    assert_equal([1, 2, 3, 4, 5, 10], u.first(6))
