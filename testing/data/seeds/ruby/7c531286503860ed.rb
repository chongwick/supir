    ENV["foo"] = "oof"
    ENV["bar"] = "rab"
    ENV.values_at("bar", "foo").should == ["rab", "oof"]
