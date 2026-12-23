    e = (1..Float::INFINITY).lazy.filter_map do |x|
      raise "too big" if x > 10000
      (x**2) % 10 if x.even?
    end
    assert_equal([4, 6, 6, 4, 0, 4], e.first(6))
    assert_equal([4, 6, 6, 4, 0, 4], e.first(6))
