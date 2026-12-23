      -> { Time.now(in: "+24:00") }.should.raise(ArgumentError, "utc_offset out of range")
      -> { Time.now(in: "+2400") }.should.raise(ArgumentError, "utc_offset out of range")

      -> { Time.now(in: "+99:00") }.should.raise(ArgumentError, "utc_offset out of range")
      -> { Time.now(in: "+9900") }.should.raise(ArgumentError, "utc_offset out of range")
