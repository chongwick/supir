    -> {
      (0..2).overlap?(1)
    }.should.raise(TypeError, "wrong argument type Integer (expected Range)")
