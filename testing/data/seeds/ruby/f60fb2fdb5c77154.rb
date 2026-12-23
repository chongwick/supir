    ENV.delete("foo")
    ENV.delete("foo").should == nil
