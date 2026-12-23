    msg = catch(:exit) do
      throw :exit,:msg
    end
    msg.should == :msg
