    obj = Object.new
    def obj.foo(*args, **kw) = yield(args, kw)
    e = obj.to_enum(:foo, k: 1)
    assert_equal([[[], {k: 1}]], e.dup.to_a)
