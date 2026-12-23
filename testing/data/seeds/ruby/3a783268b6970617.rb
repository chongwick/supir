    build = -> { {a: 1, **nil} }
    assert_not_same(build.call, build.call)
    assert_not_predicate(build.call, :frozen?)
    assert_equal({a: 1}, build.call)

    build = ->(h) { {a: 1, **h} }
    empty = {}
    assert_not_same(build[empty], build[empty])
    assert_not_predicate(build[empty], :frozen?)
