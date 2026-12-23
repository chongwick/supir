    s = 0..Float::INFINITY
    s.lazy.select { |n| true }.first(100).should ==
      s.first(100).select { |n| true }
