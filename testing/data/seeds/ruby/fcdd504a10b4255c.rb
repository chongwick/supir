    a = [1, 2, 3, 4]
    begin
      a.map! do |e|
        case e
        when 1 then -1
        when 2 then -2
        when 3 then raise StandardError, 'Oops'
        else 0
        end
      end
    rescue StandardError
    end

    a.should == [-1, -2, 3, 4]
