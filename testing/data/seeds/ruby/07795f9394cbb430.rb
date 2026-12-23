    nil.instance_variable_get(:@foo).should == nil
    -> { nil.instance_variable_get(:foo) }.should.raise(NameError)
    :foo.instance_variable_get(:@foo).should == nil
