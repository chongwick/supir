    Hash.new(5).shift.should == nil
    h = Hash.new { |*args| args }
    h.shift.should == nil
