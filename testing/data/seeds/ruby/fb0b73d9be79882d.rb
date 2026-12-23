    a = 1
    def local_var_outer_method
      b = 2
      local_variables
    end

    local_var_outer_method.should == [:b]
