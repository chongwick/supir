    begin
      raise RuntimeError.new("Some runtime error"), cause: RuntimeError.new("Some other runtime error")
    rescue => e
    end

    full_message = e.full_message
    full_message.should.include? "RuntimeError"
    full_message.should.include? "Some runtime error"
    full_message.should.include? "Some other runtime error"
