    ENV["foo"] = "bar"
    ENV.include?( "foo").should == true
