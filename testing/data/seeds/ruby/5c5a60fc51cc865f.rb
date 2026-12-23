    Proc.new { |a, b| a + b }.call(1, 2).should == 3
    Proc.new { |*args| args }.call(1, 2, 3, 4).should == [1, 2, 3, 4]
    Proc.new { |_, *args| args }.call(1, 2, 3).should == [2, 3]

    -> a, b { a + b }.call(1, 2).should == 3
    -> *args { args }.call(1, 2, 3, 4).should == [1, 2, 3, 4]
    -> _, *args { args }.call(1, 2, 3).should == [2, 3]

    proc { |a, b| a + b }.call(1, 2).should == 3
    proc { |*args| args }.call(1, 2, 3, 4).should == [1, 2, 3, 4]
    proc { |_, *args| args }.call(1, 2, 3).should == [2, 3]
