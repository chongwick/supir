    begin
      raise StandardError
    rescue StandardError => cause
      begin
        raise RuntimeError
      rescue RuntimeError => e
        e.cause.should.equal?(cause)
        e.dup.cause.should.equal?(cause)
      end
    end
