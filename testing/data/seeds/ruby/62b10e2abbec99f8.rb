    mod = Module.new

    -> {
      Module.new do
        using mod
      end
    }.should_not.raise
