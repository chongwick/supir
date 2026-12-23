    feature1125 = '[ruby-core:21901]'

    a = []
    assert_equal [], [*a]
    assert_equal [1], [1, *a]
    assert_not_same(a, [*a], feature1125)
    a = [2]
    assert_equal [2], [*a]
    assert_equal [1, 2], [1, *a]
    assert_not_same(a, [*a], feature1125)
    a = [2, 3]
    assert_equal [2, 3], [*a]
    assert_equal [1, 2, 3], [1, *a]
    assert_not_same(a, [*a], feature1125)

    a = nil
    assert_equal [], [*a]
    assert_equal [1], [1, *a]
