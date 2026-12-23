        -> {
          Complex("1-2i\0")
        }.should.raise(ArgumentError, "string contains null byte")
