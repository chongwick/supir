    klass = Data.define

    test = klass.new

    assert_equal(klass.new, test)
    assert_not_equal(Data.define.new, test)

    assert_equal('#<data>', test.inspect)
    assert_equal([], test.members)
    assert_equal({}, test.to_h)
    assert_predicate(test, :frozen?)
