    t = Thread.new {
      Thread.current.report_on_exception = false
      raise "Hello"
    }
    -> { t.value }.should.raise(RuntimeError, "Hello")
