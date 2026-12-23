    (Complex(5, 1) <=> Complex(2)).should == nil
    (Complex(1) <=> Complex(2, 1)).should == nil
    (5 <=> Complex(2, 1)).should == nil
