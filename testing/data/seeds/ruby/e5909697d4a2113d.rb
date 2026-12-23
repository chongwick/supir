    e = []
    orig = ENV.to_hash
    begin
      ENV.clear
      ENV["1"] = "3"
      ENV["2"] = "4"
      ENV.each_key { |k| e << k }.should.equal?(ENV)
      e.should.include?("1")
      e.should.include?("2")
    ensure
      ENV.replace orig
    end
