    c = -> { throw :foo, :msg }
    catch(:foo) { c.call }.should == :msg
