      ENV["foo"] = "oof"
      ENV["bar"] = "rab"
      ENV.fetch_values("bar", "foo").should == ["rab", "oof"]
