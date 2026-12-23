    Integer("1 ").should == 1
    Integer("1   ").should == 1
    Integer("1\t\n").should == 1
