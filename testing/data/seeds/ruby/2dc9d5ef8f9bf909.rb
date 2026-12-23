    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    -> {
      m.byteoffset([])
    }.should.raise(TypeError, "no implicit conversion of Array into Integer")
