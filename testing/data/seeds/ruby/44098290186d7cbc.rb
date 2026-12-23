    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    -> {
      m.byteoffset(-1)
    }.should.raise(IndexError, "index -1 out of matches")

    -> {
      m.byteoffset(3)
    }.should.raise(IndexError, "index 3 out of matches")
