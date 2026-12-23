    a = [4, 3, 2, 1]
    begin
      a.sort_by! do |e|
        raise StandardError, 'Oops' if e == 1
        e
      end
    rescue StandardError
    end

    a.should == [4, 3, 2, 1]
