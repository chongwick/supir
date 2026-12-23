    if true then
      123
    end.should == 123

    if true then ; 123; end.should == 123
