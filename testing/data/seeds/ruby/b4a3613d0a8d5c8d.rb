    results = []
    for i in 1..2
      -> { results << binding.local_variable_get(:i) }.call
    end

    results.should == [1, 2]
