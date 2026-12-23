    begin
      raise RuntimeError
    rescue RuntimeError => e
      -> { raise e }.should.raise(RuntimeError, cause: nil)
    end
