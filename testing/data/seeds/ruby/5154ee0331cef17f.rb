    ENV.merge!("foo" => "0", "bar" => "1").should.equal?(ENV)
    ENV["foo"].should == "0"
    ENV["bar"].should == "1"
