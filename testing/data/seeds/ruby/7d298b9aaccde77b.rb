    a = [1, 2, 3]
    begin
      a.delete_if { raise StandardError, 'Oops' }
    rescue
    end

    a.should == [1, 2, 3]
