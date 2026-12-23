    obj = Object.new
    -> {
      obj.define_singleton_method(:test)
    }.should.raise(ArgumentError)
