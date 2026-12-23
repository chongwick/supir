    def local_var_method
      a = 1
      1.times do |;a|
        return local_variables
      end
    end

    local_var_method.should == [:a]
