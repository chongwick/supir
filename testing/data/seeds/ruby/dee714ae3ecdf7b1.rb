    s = 0..Float::INFINITY
    s.lazy.take(100).force.should ==
      s.take(100)
