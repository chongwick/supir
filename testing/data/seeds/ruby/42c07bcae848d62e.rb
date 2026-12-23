    seq = (1.0997r .. 1.1r).step(0.0001r)
    assert_equal(1.1r, seq.last, '[ruby-core:100312] [Bug #17218]')
