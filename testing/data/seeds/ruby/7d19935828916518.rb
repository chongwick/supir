      -> {
        Time.new("2020-12-25 00:56")
      }.should.raise(ArgumentError, /\Amissing sec part: 00:56\z|can't parse:/)

      -> {
        Time.new("2020-12-25T00:56")
      }.should.raise(ArgumentError, /\Amissing sec part: 00:56\z|can't parse:/)

      -> {
        Time.new("2020-12-25 00")
      }.should.raise(ArgumentError, /\Amissing min part: 00\z|can't parse:/)
