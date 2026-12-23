    ENV["foo="] = nil
    ENV.key?("foo=").should == false
