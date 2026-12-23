    min = Float::MIN
    (0..3).each do |n|
      n -= Float::MIN_10_EXP
      f = min.floor(n)
      assert_operator(f, :<=, Float::MIN, "floor(#{n})")
      assert_operator(f, :>=, Float::MIN.floor(n-1), "ceil(#{n})")
    end
