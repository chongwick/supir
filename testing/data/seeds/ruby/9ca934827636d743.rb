    h = Hash.new(42)
    h.default_proc = Proc.new { 6 }
    h.default.should == nil
    h.default_proc.call.should == 6
