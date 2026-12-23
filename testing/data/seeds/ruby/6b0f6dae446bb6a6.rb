    i = 0
    while i < 10
      i += 1
      break if i > 5
    end
    i.should == 6
