    -> {
      Thread.each_caller_location
    }.should.raise(LocalJumpError, "no block given")
