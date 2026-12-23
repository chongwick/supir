    h = {}
    h.default = 42
    h.default.should == 42
    h.send(:initialize, 1)
    h.default.should == 1
    h.send(:initialize)
    h.default.should == nil
