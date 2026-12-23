    orig = ENV.to_hash
    e = []
    begin
      ENV.clear
      ENV["foo"] = "bar"
      ENV["baz"] = "boo"
      ENV.each_pair { |k, v| e << [k, v] }.should.equal?(ENV)
      e.should.include?(["foo", "bar"])
      e.should.include?(["baz", "boo"])
    ensure
      ENV.replace orig
    end
