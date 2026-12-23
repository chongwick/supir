    lazy = 10.times.lazy.map do |i|
      raise "foo"
    end

    lazy = lazy.reject(&:nil?)

    -> {
      lazy.first
    }.should.raise(RuntimeError, "foo")
