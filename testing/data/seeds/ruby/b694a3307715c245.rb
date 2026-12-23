    ENV["foo"] = "bar"
    ENV["foo"] = nil
    ENV.key?("foo").should == false
