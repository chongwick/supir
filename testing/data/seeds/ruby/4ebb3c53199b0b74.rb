    a = [1, 2, 3, 4]
    begin
      a.delete_if do |e|
        case e
        when 2 then true
        when 3 then raise StandardError, 'Oops'
        else false
        end
      end
    rescue StandardError
    end

    a.should == [1, 3, 4]
