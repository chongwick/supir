    ENV["foo"] = "bar"
    ENV.key("bar").should == "foo"
