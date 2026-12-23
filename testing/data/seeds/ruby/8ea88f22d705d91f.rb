      -> {
        Time.new("2020-12")
      }.should.raise(ArgumentError, /no time information|can't parse:/)
