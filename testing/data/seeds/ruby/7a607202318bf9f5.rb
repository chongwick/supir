    o = Object.new
    o.freeze
    -> {o.instance_variable_set(:@foo, 1)}.should.raise(RuntimeError)
