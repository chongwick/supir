    for i in 1..2 do
      -> {
        inside_proc = 42
      }.call
    end
    local_variables.should == [:i]
