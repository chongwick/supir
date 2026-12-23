    proc = Proc.new { }
    proc.freeze
    proc.frozen?.should == true
    proc.dup.frozen?.should == false
