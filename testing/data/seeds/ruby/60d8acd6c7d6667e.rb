    ENV["foo"] = "bar"
    ENV.delete("foo").should == "bar"
