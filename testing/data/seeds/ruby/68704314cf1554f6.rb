    begin
      begin
        begin
          raise 'origin exception'
        rescue
          raise 'intermediate exception'
        end
      rescue
        raise 'last exception'
      end
    rescue => e
      exception = e
    end

    exception.full_message.should.include? "last exception"
    exception.full_message.should.include? "intermediate exception"
    exception.full_message.should.include? "origin exception"
