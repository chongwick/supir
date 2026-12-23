    s = 0..Float::INFINITY
    s.lazy.grep_v(String).first(100).should ==
      s.first(100).grep_v(String)
