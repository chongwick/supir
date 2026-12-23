    Object.should_not_receive(:const_missing)
    defined?(::DefinedSpecsUndefined).should == nil
