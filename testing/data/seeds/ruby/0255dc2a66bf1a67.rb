    klass = Data.define(:x, :y)
    d = klass.new(1, 2)

    -> {
      d.deconstruct_keys
    }.should.raise(ArgumentError, /wrong number of arguments \(given 0, expected 1\)/)
