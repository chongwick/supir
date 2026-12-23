    ENV["foo"] = "bar"
    ENV.fetch("foo").should == "bar"
