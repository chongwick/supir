        -> {
          Complex("79+4i".encode("UTF-16"), exception: false)
        }.should.raise(Encoding::CompatibilityError, "ASCII incompatible encoding: UTF-16")
