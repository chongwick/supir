    -> {
      ENV.key(Object.new)
    }.should.raise(TypeError, "no implicit conversion of Object into String")
