    enum = ENV.select
    ENV["foo"] = "bar"
    enum.each { |k, v| k == "foo" }.should == { "foo" => "bar"}
