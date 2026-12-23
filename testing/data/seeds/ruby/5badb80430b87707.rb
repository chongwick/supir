        match_data = /(?<f>foo)(?<b>bar)/.match("foobar")

        -> {
          match_data.bytebegin(-1)
        }.should.raise(IndexError, "index -1 out of matches")

        -> {
          match_data.bytebegin(3)
        }.should.raise(IndexError, "index 3 out of matches")
