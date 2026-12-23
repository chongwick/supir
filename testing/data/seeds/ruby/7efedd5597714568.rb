    s = 0..Float::INFINITY
    s.lazy.to_enum(:with_index).first(100).should ==
      s.first(100).to_enum.to_enum(:with_index).to_a
