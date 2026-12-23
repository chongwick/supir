    orig = ENV.to_hash
    begin
      ENV.clear
      -> { ENV.reject! }.should_not.raise(LocalJumpError)
    ensure
      ENV.replace orig
    end
