    a = [1, 2, 3]
    begin
      a.map! { raise StandardError, 'Oops' }
    rescue
    end

    a.should == [1, 2, 3]
