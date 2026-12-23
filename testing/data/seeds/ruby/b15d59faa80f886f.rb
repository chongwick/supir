    s = 0..Float::INFINITY
    s.lazy.chunk_while { |a, b| false }.should.is_a?(Enumerator::Lazy)
