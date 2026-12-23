    a = 1
    b = nil
    binding.local_variables.should == [:a, :b]
