    test = Class.new(Data.define(:a)).freeze.new(a: 0)
    assert_kind_of(Data, test)
    assert_equal([:a], test.members)
