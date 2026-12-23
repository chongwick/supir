    ENV["foo"] = "oof"
    ENV["bar"] = "rab"
    ENV.values_at("x", "bar", "y", "foo", "z").should == [nil, "rab", nil, "oof", nil]
