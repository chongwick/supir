    min = Float::MIN
    (-Float::MIN_10_EXP).times do |n|
      assert_equal(10.pow(-n), min.ceil(n))
    end
    (0..3).each do |n|
      n -= Float::MIN_10_EXP
      f = min.ceil(n)
      assert_operator(f, :>=, Float::MIN, "ceil(#{n})")
      assert_operator(f, :<=, Float::MIN.ceil(n-1), "ceil(#{n})")
    end
