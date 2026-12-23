      -> {
        Time.new(2000, 1, 1, 12, 0, 0, "+05:00", in: "+05:00")
      }.should.raise(ArgumentError, "timezone argument given as positional and keyword arguments")
