    invalid_keys = [Object.new, 12]
    invalid_keys.each do |key|
      -> { Fiber[key] }.should.raise(TypeError)
    end
