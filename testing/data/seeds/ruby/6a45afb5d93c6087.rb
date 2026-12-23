    enum = ENV.select!
    ENV["foo"] = "bar"
    enum.each { |k, v| k != "foo" }
    ENV["foo"].should == nil
