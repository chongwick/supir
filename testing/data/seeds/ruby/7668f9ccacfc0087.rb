    begin
      begin
        raised_first = StandardError.new('first')
        raise raised_first
      rescue => caught_first
        raised_second = raised_first.exception('second')
        raise raised_second
      end
    rescue => caught_second
    end

    raised_first.should == caught_first
    raised_second.should == caught_second
