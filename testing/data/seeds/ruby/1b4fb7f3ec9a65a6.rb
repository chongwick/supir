    i = 0
    begin
      i += 1
      break if i > 5
    end until i > 9

    i.should == 6
