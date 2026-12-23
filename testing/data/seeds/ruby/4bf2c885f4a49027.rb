    a = raise rescue 2; assert_equal(2, a)
    a, b = raise rescue [3,4]; assert_equal([3, 4], [a, b])
