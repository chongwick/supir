        Float("abc", exception: false).should == nil
        Float(:sym, exception: false).should == nil
