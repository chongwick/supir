    ENV["foo"] = "bar"
    ENV.value?("bar").should == true
