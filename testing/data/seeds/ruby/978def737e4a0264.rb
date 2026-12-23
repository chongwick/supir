    begin
      begin
        raise 'the cause'
      rescue
        raise 'main exception'
      end
    rescue => e
      exception = e
    end

    exception.full_message.should.include? "main exception"
    exception.full_message.should.include? "the cause"
