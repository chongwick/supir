    msg = catch(:exit) do
      throw :exit
    end
    msg.should == nil
