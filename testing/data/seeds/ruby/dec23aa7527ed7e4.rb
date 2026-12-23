    -> { Time.now.getlocal("+24:00") }.should.raise(ArgumentError, "utc_offset out of range")
    -> { Time.now.getlocal("+2400") }.should.raise(ArgumentError, "utc_offset out of range")

    -> { Time.now.getlocal("+99:00") }.should.raise(ArgumentError, "utc_offset out of range")
    -> { Time.now.getlocal("+9900") }.should.raise(ArgumentError, "utc_offset out of range")
