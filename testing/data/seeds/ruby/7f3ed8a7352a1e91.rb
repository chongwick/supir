    res = catch :blah do
      throw :blah, :return_value
    end
    res.should == :return_value
