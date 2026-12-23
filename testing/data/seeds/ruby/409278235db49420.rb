    begin
      line = __LINE__; raise "first line\nsecond line\nthird line"
    rescue => e
      full_message = e.full_message(highlight: true, order: :top).lines
      full_message[0].should.start_with?("#{__FILE__}:#{line}:in ")
      full_message[0].should.end_with?(": \e[1mfirst line (\e[1;4mRuntimeError\e[m\e[1m)\e[m\n")
      full_message[1].should == "\e[1msecond line\e[m\n"
      full_message[2].should == "\e[1mthird line\e[m\n"
    end
