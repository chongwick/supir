    Object.const_defined?(:ENV).should == true
    ENV.respond_to?(:[]).should == true
