    Object.constants.each { |c| c[0].should == c[0].upcase }
    IO.constants.each { |c| c[0].should == c[0].upcase }
