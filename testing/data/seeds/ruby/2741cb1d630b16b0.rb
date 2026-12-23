      -> {
        Time.new("2020-12-25 00:56 +09:00")
      }.should.raise(ArgumentError, /missing sec part: 00:56 |can't parse:/)

      -> {
        Time.new("2020-12-25 00 +09:00")
      }.should.raise(ArgumentError, /missing min part: 00 |can't parse:/)
