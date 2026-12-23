    s = 0..Float::INFINITY
    s.lazy.chunk_while { |a, b| false }.first(100).should ==
      s.first(100).chunk_while { |a, b| false }.to_a
