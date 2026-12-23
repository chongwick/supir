    a = [1, 2, 3, 4]
    begin
      a.fill do |i|
        case i
        when 0 then -1
        when 1 then -2
        when 2 then raise StandardError, 'Oops'
        else 0
        end
      end
    rescue StandardError
    end

    a.should == [-1, -2, 3, 4]
