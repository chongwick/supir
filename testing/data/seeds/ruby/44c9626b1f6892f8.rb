    assert_equal(:hit, (case; when true, *[a: raise("late")] then :hit; end))
    assert_equal(:hit, (case; when *[a: 1], raise("late") then :hit; end))
    assert_equal(:hit, (case 1; when 1, *[a: raise("late")] then :hit; end))
