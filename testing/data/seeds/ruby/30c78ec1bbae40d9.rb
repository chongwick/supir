    ENV.delete("foo")
    ENV.delete("foo") { |name| "bar" }.should == "bar"
