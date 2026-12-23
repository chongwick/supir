    s = 0..Float::INFINITY
    s.lazy.drop_while { |n| n < 100 }.first(100).should ==
      s.first(200).drop_while { |n| n < 100 }
