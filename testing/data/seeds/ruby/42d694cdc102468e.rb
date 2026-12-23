    u = [0, 1, nil, 2, 3, nil].to_enum.lazy.compact
    assert_equal([0, 1, 2, 3], u.force)
