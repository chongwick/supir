      klass = Data.define(:x, :y)
      d = klass.new(1, 2)

      -> {
        d.deconstruct_keys([0, []])
      }.should.raise(TypeError, "0 is not a symbol nor a string")
