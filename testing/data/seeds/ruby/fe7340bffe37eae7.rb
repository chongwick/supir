    refinement = Module.new

    result = nil
    mod = Module.new do
      result = using refinement
    end

    result.should.equal?(mod)
