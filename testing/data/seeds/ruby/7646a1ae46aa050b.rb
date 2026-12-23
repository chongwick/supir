    -> {
      Integer("777", "8")
    }.should.raise(TypeError, "no implicit conversion of String into Integer")
