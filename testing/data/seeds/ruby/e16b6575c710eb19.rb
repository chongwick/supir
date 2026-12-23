    s = 0..Float::INFINITY
    s.lazy.zip(s).first(100).should ==
      s.first(100).zip(s)
