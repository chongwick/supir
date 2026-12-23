    a = [1, 2, 3]
    begin
      a.fill { raise StandardError, 'Oops' }
    rescue
    end

    a.should == [1, 2, 3]
