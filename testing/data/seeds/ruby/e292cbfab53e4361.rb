      -> {
        File.dirname('/home/jason', -1)
      }.should.raise(ArgumentError, "negative level: -1")
