    i = 0
    until i > 9
      i += 1
      break if i > 5
    end
    i.should == 6
