    ENV["foo"] = "bar"
    ENV.assoc("foo").should == ["foo", "bar"]
