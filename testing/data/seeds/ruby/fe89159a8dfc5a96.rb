    (Complex(5, 1) <=> "cmp").should == nil
    (Complex(1) <=> "cmp").should == nil
    (Complex(1) <=> Object.new).should == nil
