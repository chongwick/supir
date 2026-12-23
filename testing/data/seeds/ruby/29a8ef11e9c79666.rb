    key = "foo".freeze
    h = {}
    h[key] = 0
    h.keys[0].should.equal?(key)
