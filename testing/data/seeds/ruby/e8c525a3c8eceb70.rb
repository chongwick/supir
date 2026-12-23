      -> {
        Time.new("a\nb")
      }.should.raise(ArgumentError, "can't parse: \"a\\nb\"")
