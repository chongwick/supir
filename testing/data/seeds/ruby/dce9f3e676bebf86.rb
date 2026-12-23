    hash = {a: 1}.freeze
    object = Object.new
    object.define_singleton_method(:to_hash) { hash }

    result = {**object}
    assert_equal({a: 1}, result)
    assert_not_same(hash, result)
    assert_not_predicate(result, :frozen?)
