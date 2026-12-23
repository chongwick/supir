    def self.t(**kw, &b) [kw, b] end

    pr = ->{}
    h = {a: pr}
    a = []

    ary = t(**h, &h.delete(:a))
    assert_equal([{a: pr}, pr], ary)

    h = {a: pr}
    ary = t(*a, **h, &h.delete(:a))
    assert_equal([{a: pr}, pr], ary)
