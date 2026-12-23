    -> { eval '1.+(1 rescue 1)' }.should.raise(SyntaxError)
    eval('1.+((1 rescue 1))').should == 2
