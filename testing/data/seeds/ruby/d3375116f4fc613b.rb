    var = 1
    lambda { |var| var }.call(2).should == 2
    var.should == 1
