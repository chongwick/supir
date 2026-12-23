    s = 0..Float::INFINITY
    s.lazy.slice_before { |n| true }.should.is_a?(Enumerator::Lazy)
