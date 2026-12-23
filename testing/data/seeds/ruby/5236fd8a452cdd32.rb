    GC.stress.should == false
    GC.stress = true
    GC.stress.should == true
    GC.stress = false
    GC.stress.should == false
