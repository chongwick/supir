    sum = 0
    for i in 1..3
      -> { binding.local_variable_set(:sum, sum + i) }.call
    end

    sum.should == 6
