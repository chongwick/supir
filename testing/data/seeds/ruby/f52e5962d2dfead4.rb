    struct = Struct.new(:x, :y)
    s = struct.new(1, 2)

    -> {
      s.deconstruct_keys([0, []])
    }.should.raise(TypeError, "no implicit conversion of Array into Integer")
