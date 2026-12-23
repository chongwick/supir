    s = 0..Float::INFINITY
    s.lazy.slice_before { |n| true }.first(100).should ==
      s.first(100).slice_before { |n| true }.to_a
