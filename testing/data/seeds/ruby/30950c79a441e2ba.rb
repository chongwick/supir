    -> do
      ENV.fetch("foo", "default") { "bar" }.should == "bar"
    end.should complain(/block supersedes default value argument/)
