    a = [1, 2, 3]
    begin
      a.sort_by! { raise StandardError, 'Oops' }
    rescue
    end

    a.should == [1, 2, 3]
