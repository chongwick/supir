    s = 0..Float::INFINITY
    s.lazy.reject { |n| false }.first(100).should ==
      s.first(100).reject { |n| false }
