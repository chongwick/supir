    ENV["foo"] = "bar"
    ENV.inspect.should =~ /\{.*"foo" *=> *"bar".*\}/
    ENV.delete "foo"
