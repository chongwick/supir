    j = 0
    for i in 1..5
      next if i == 2

      j += i
    end

    j.should == 13
