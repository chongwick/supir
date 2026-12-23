    seq = (1.0997r .. 1.1r).step(0.0001r)
    assert_equal([1.0997r, 1.0998r, 1.0999r, 1.1r], seq.to_a, '[ruby-core:100312] [Bug #17218]')
