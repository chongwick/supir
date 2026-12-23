    i = 0
    begin
      i += 1
      break if i > 5
    end while i < 10

    i.should == 6
