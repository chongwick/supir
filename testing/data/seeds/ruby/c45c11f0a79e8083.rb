    (Complex(5) <=> Complex(2)).should == 1
    (Complex(2) <=> Complex(3)).should == -1
    (Complex(2) <=> Complex(2)).should == 0

    (Complex(5) <=> 2).should == 1
    (Complex(2) <=> 3).should == -1
    (Complex(2) <=> 2).should == 0
