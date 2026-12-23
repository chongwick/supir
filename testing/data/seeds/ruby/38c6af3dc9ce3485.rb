    h = Hash.new(1)
    h.select { true }.default.should == nil
    h[:a] = 1
    h.select { true }.default.should == nil
