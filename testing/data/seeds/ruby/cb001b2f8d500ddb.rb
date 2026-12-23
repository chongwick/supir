    s = 0..Float::INFINITY
    s.lazy.drop(100).first(100).should ==
      s.first(200).drop(100)
