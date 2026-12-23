    ENV["foo"] = "bar"
    (ENV.select { |k, v| k == "foo" }).should == { "foo" => "bar" }
