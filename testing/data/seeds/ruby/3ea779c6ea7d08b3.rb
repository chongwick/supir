    h = { "a" => 1, "b" => 2, "c" => 3, "d" => 4 }
    key1 = "foo".dup
    key2 = "foo".dup
    key1.should_not.equal?(key2)
    h[key1] = 41
    frozen_key = h.keys.last
    frozen_key.should_not.equal?(key1)
    h[key2] = 42
    h.keys.last.should.equal?(frozen_key)
    h.keys.last.should_not.equal?(key2)
