    p = proc { |a| b = 1; eval("c = 2; binding.local_variables") }
    p.call.should == [:c, :a, :b, :p]
