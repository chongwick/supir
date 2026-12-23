    a = [1]
    a.shift
    a.delete(nil).should == nil
