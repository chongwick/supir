    s = 0..Float::INFINITY
    s.lazy.zip(0..1000).first(100).should ==
      s.first(100).zip(0..100)
