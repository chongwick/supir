    -> {
      Class.new { define_singleton_method(:test, "self") }
    }.should.raise(TypeError)

    -> {
      Class.new { define_singleton_method(:test, 1234) }
    }.should.raise(TypeError)
