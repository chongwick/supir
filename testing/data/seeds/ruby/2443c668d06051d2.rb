    -> {
      Class.new { define_method(1001, -> {}) }
    }.should.raise(TypeError, /is not a symbol nor a string/)

    -> {
      Class.new { define_method([], -> {}) }
    }.should.raise(TypeError, /is not a symbol nor a string/)
