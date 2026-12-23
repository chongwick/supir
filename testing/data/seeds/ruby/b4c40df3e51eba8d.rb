    -> {
      '1.2'.encode("UTF-16").to_f
    }.should.raise(Encoding::CompatibilityError, "ASCII incompatible encoding: UTF-16")
