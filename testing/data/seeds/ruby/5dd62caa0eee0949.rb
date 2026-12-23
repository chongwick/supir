    res = catch :blah do
      throw :blah
    end
    res.should == nil
