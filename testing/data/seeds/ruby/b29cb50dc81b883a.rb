    -> {
      Class.new { define_method(:test, "self") }
    }.should.raise(TypeError, "wrong argument type String (expected Proc/Method/UnboundMethod)")

    -> {
      Class.new { define_method(:test, 1234) }
    }.should.raise(TypeError, "wrong argument type Integer (expected Proc/Method/UnboundMethod)")

    -> {
      Class.new { define_method(:test, nil) }
    }.should.raise(TypeError, "wrong argument type NilClass (expected Proc/Method/UnboundMethod)")
