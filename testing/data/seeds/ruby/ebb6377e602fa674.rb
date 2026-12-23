    orig = ENV.to_hash
    begin
      ENV.clear
      ENV["foo"] = "bar"
      ENV["baz"] = "boo"
      ENV.size.should == 2
    ensure
      ENV.replace orig
    end
