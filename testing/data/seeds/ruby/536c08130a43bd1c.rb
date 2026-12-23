      -> {
        Time.new("2020-12-25 00:56:17. +0900")
      }.should.raise(ArgumentError, /subsecond expected after dot: 00:56:17. |can't parse:/)
