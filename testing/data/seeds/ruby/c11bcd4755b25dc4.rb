    ENV.delete("foo")
    ENV.key("foo").should == nil
