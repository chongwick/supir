    cause = RuntimeError.new "cause"
    begin
      raise cause
    rescue
      -> { 1 / 0 }.should.raise(ZeroDivisionError, cause:)
    end
