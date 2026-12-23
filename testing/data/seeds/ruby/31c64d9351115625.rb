    ENV["foo"] = "bar"
    (ENV.select! { |k, v| k != "foo" }).should == ENV
