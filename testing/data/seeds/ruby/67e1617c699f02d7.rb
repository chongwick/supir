    ENV.delete("foo")
    ENV.include?( "foo").should == false
