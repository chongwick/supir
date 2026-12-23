      -> {
        Time.new("2020-12-25")
      }.should.raise(ArgumentError, /no time information|can't parse:/)
