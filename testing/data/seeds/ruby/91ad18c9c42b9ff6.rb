    i = 0
    %w(1) || 2 while (i += 1) < 100
    assert_equal(100, i)
