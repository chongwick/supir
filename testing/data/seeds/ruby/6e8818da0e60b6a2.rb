      -> {
        Time.new("2021-11-31 00:00:59 +09:00 abc")
      }.should.raise(ArgumentError, /can't parse.+ abc/)
