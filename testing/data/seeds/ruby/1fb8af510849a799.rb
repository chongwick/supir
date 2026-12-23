    ENV.replace("foo" => "0", "bar" => "1").should.equal?(ENV)
    ENV.size.should == 2
    ENV["foo"].should == "0"
    ENV["bar"].should == "1"
