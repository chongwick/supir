    s = 0..Float::INFINITY
    s.lazy.uniq.first(100).should ==
      s.first(100).uniq
