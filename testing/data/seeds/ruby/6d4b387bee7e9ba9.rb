    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    -> {
      m.offset("y")
    }.should.raise(IndexError, "undefined group name reference: y")

    -> {
      m.offset(:y)
    }.should.raise(IndexError, "undefined group name reference: y")
