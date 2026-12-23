    Proc.new(&->{}).lambda?.should == true
    Proc.new(&proc{}).lambda?.should == false
