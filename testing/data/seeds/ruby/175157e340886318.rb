    h = Hash.new { |*args| args }
    h.default.should == nil
