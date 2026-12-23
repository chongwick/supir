    ENV["foo"] = "bar"
    ENV.delete("foo")
    ENV["foo"].should == nil
