    begin
      raise Exception, "the cause"
    rescue Exception => cause
      -> {
        raise RuntimeError, "the consequence"
      }.should.raise(RuntimeError, "the consequence", cause:)
    end
