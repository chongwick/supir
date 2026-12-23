    chilled_string = eval('"chilled"')

    assert_not_predicate chilled_string, :frozen?

    assert_not_predicate chilled_string.dup, :frozen?
    assert_not_predicate chilled_string.clone, :frozen?

    # @+ treat the original string as frozen
    assert_not_predicate(+chilled_string, :frozen?)
    assert_not_same chilled_string, +chilled_string

    # @- treat the original string as mutable
    assert_predicate(-chilled_string, :frozen?)
    assert_not_same chilled_string, -chilled_string
