      -> {
        Time.new("2021-11-31 00:00:60 +09:00".encode("utf-32le"))
      }.should.raise(ArgumentError, "time string should have ASCII compatible encoding")
