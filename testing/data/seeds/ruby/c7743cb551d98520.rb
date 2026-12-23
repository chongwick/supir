    child = []
    [child].flatten!
    assert_not_predicate(child, :frozen?)
