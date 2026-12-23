    -> {
      Class.new { define_method(:test) }
    }.should.raise(ArgumentError)
