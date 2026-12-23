    j = 0
    for i in 1..3
      j += i

      break if i == 2
    end.should == nil

    j.should == 3
