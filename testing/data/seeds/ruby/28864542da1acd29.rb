    -> {
      class << 1
        def xyz
          self
        end
      end
    }.should.raise(TypeError, "can't define singleton")
