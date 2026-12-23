    counter = 0

    begin
      counter += 1
      raise "An exception"
    rescue
      retry unless counter == 7
    end

    counter.should == 7
