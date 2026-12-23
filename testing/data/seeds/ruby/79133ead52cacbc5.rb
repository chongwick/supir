    ENV.reject! { false }.should == nil
    ENV["foo"] = "bar"
    ENV.reject! { |k, v| k == "foo" }.should.equal?(ENV)
    ENV["foo"].should == nil
