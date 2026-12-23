    begin
      line = __LINE__; raise "first line\nsecond line"
    rescue => e
      full_message = e.full_message(highlight: false, order: :top).lines
      full_message[0].should.start_with?("#{__FILE__}:#{line}:in ")
      full_message[0].should.end_with?(": first line (RuntimeError)\n")
      full_message[1].should == "second line\n"
    end
