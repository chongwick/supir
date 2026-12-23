    proc(&->{}).lambda?.should == true
    proc(&proc{}).lambda?.should == false
