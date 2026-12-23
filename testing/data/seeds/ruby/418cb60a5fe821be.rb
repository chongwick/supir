    s = 0..Float::INFINITY
    s.lazy.flat_map { |n| [-n, +n] }.first(200).should ==
      s.first(100).flat_map { |n| [-n, +n] }.to_a
