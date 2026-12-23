    -> { Time.now.localtime("+24:00") }.should.raise(ArgumentError, "utc_offset out of range")
    -> { Time.now.localtime("+2400") }.should.raise(ArgumentError, "utc_offset out of range")

    -> { Time.now.localtime("+99:00") }.should.raise(ArgumentError, "utc_offset out of range")
    -> { Time.now.localtime("+9900") }.should.raise(ArgumentError, "utc_offset out of range")
