    struct = Struct.new(:x)
    obj = struct.new(1)

    -> {
      obj.deconstruct_keys
    }.should.raise(ArgumentError, /wrong number of arguments \(given 0, expected 1\)/)
