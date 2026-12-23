    result = nil

    -> do
      eval <<-CODE
        a = [1, 2, 3]
        result = a.map { |a| a = 3 }
      CODE
    end.should_not complain(verbose: true)

    result.should == [3, 3, 3]
