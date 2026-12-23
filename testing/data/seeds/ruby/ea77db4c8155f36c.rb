    s = 0..Float::INFINITY
    s.lazy.map { |n| n }.first(100).should ==
      s.first(100).map { |n| n }.to_a
