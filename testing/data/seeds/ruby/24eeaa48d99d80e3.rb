    ->{}.curry.lambda?.should == true
    proc{}.curry.lambda?.should == false
    Proc.new{}.curry.lambda?.should == false
