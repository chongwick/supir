    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    -> {
      m.offset([])
    }.should.raise(TypeError, "no implicit conversion of Array into Integer")
