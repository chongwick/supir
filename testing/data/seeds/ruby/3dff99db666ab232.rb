    -> x, y{}.curry.call(42).lambda?.should == true
    proc{|x,y|}.curry.call(42).lambda?.should == false
    Proc.new{|x,y|}.curry.call(42).lambda?.should == false
