    ENV["foo"] = "bar"
    ENV.fetch("foo") { fail "should not get here"}.should == "bar"
