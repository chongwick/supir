    Thread.new do
      th = Thread.current
      th.freeze
      -> {
        th[:foo] = "bar"
      }.should.raise(FrozenError, "can't modify frozen thread locals")
    end.join
