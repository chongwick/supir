    -> {
      '79+4i'.encode("UTF-16").to_c
    }.should.raise(Encoding::CompatibilityError, "ASCII incompatible encoding: UTF-16")
