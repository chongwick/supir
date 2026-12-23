    e = RuntimeError.new("Some runtime error")
    e.backtrace.should == nil
    full_message = e.full_message(highlight: false, order: :top).lines
    full_message[0].should.start_with?("#{__FILE__}:#{__LINE__-1}:in ")
    full_message[0].should.end_with?("': Some runtime error (RuntimeError)\n")
