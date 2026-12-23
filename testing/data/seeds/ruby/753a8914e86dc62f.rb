    (0..3).each do |n|
      n -= Float::MIN_10_EXP
      f = Float::MIN.round(n)
      assert_include([Float::MIN.floor(n), Float::MIN.ceil(n)], f, "round(#{n})")
    end
