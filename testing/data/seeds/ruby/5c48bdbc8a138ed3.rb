    if ENV.keys.size > 0
      ENV.should_not.empty?
    end
    orig = ENV.to_hash
    begin
      ENV.clear
      ENV.should.empty?
    ensure
      ENV.replace orig
    end
