    s = 0..Float::INFINITY
    s.lazy.slice_when { |a, b| true }.should.is_a?(Enumerator::Lazy)
