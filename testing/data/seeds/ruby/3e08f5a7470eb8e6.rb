    a = []
    [1,2].inject(0) {|*args| a << args; args[0] + args[1]}
    a.should == [[0, 1], [1, 2]]
