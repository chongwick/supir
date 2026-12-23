    catch(:blah) do
      :value
      throw :blah
      fail("throw didn't transfer the control")
    end.should == nil
