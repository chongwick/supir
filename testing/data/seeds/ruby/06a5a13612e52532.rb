        -> {
          Complex("79+4i".encode("UTF-16"))
        }.should.raise(Encoding::CompatibilityError, "ASCII incompatible encoding: UTF-16")
