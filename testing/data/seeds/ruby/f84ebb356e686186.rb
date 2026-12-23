    s = 0..Float::INFINITY
    s.lazy.chunk { |n| n.even? }.first(100).should ==
      s.first(100).chunk { |n| n.even? }.to_a
