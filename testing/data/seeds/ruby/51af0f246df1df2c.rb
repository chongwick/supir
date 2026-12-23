    ENV.merge!({"foo" => "multi1"}, {"bar" => "multi2"}).should.equal?(ENV)
    ENV["foo"].should == "multi1"
    ENV["bar"].should == "multi2"
