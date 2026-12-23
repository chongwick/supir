    block = -> { "%.25555555555555555555555555555555555555s" % "hello world" }
    block.should.raise(ArgumentError)
