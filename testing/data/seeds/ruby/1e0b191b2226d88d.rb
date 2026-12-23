    begin
      1 / 0
    rescue => cause
      -> { raise "foo" }.should.raise(RuntimeError, cause:)
    end
