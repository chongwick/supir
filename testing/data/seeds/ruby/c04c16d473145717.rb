    s = 0..Float::INFINITY
    s.lazy.slice_after { |n| true }.should.is_a?(Enumerator::Lazy)
