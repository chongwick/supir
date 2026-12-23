    s = 0..Float::INFINITY
    s.lazy.grep(Numeric).first(100).should ==
      s.first(100).grep(Numeric)
