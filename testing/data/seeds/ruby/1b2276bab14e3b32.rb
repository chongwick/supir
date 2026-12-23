        match_data = /(?<f>foo)(?<b>bar)/.match("foobar")

        -> {
          match_data.bytebegin("y")
        }.should.raise(IndexError, "undefined group name reference: y")
