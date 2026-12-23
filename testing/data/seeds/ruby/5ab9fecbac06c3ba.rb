    def self.a(b: 1, **) [b, **] end
    kw = {b: 2, c: 3}
    assert_equal([2, {c: 3}], a(**kw))
    assert_equal({b: 2, c: 3}, kw)
