    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    -> {
      m.byteoffset("y")
    }.should.raise(IndexError, "undefined group name reference: y")

    -> {
      m.byteoffset(:y)
    }.should.raise(IndexError, "undefined group name reference: y")
