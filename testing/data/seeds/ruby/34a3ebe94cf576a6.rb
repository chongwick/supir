    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    -> {
      m.deconstruct_keys(['year', :foo])
    }.should.raise(TypeError, "wrong argument type String (expected Symbol)")
