    s = 0..Float::INFINITY
    s.lazy.slice_when { |a, b| true }.first(100).should ==
      s.first(100).slice_when { |a, b| true }.to_a
