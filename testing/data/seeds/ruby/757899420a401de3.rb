    r2kh = Hash.ruby2_keywords_hash(kw: 2)
    r2kea = [r2kh]
    r2ka = [1, r2kh]

    def self.s(*) ->(*a){a}.call(*) end
    assert_equal([], s)
    assert_equal([1], s(1))
    assert_equal([{kw: 2}], s(kw: 2))
    assert_equal([{kw: 2}], s(**{kw: 2}))
    assert_equal([1, {kw: 2}], s(1, kw: 2))
    assert_equal([1, {kw: 2}], s(1, **{kw: 2}))
    assert_equal([{kw: 2}], s(*r2kea))
    assert_equal([1, {kw: 2}], s(*r2ka))

    singleton_class.remove_method(:s)
    def self.s(*, kw: 0) [*->(*a){a}.call(*), kw] end
    assert_equal([0], s)
    assert_equal([1, 0], s(1))
    assert_equal([2], s(kw: 2))
    assert_equal([2], s(**{kw: 2}))
    assert_equal([1, 2], s(1, kw: 2))
    assert_equal([1, 2], s(1, **{kw: 2}))
    assert_equal([2], s(*r2kea))
    assert_equal([1, 2], s(*r2ka))

    singleton_class.remove_method(:s)
    def self.s(*, **kw) [*->(*a){a}.call(*), kw] end
    assert_equal([{}], s)
    assert_equal([1, {}], s(1))
    assert_equal([{kw: 2}], s(kw: 2))
    assert_equal([{kw: 2}], s(**{kw: 2}))
    assert_equal([1, {kw: 2}], s(1, kw: 2))
    assert_equal([1, {kw: 2}], s(1, **{kw: 2}))
    assert_equal([{kw: 2}], s(*r2kea))
    assert_equal([1, {kw: 2}], s(*r2ka))

    singleton_class.remove_method(:s)
    def self.s(*, kw: 0, **kws) [*->(*a){a}.call(*), kw, kws] end
    assert_equal([0, {}], s)
    assert_equal([1, 0, {}], s(1))
    assert_equal([2, {}], s(kw: 2))
    assert_equal([2, {}], s(**{kw: 2}))
    assert_equal([1, 2, {}], s(1, kw: 2))
    assert_equal([1, 2, {}], s(1, **{kw: 2}))
    assert_equal([2, {}], s(*r2kea))
    assert_equal([1, 2, {}], s(*r2ka))
