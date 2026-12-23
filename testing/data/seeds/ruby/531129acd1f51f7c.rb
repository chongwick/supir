    empty = []
    assert_equal(:hit, (case; when *empty, [*empty] then :hit; end))
    assert_equal(:hit, (case []; when *empty, [*empty] then :hit; end))
    assert_nil(case 1; when *empty, [1] then :hit; end)
