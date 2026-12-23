    e = RuntimeError.new("Some runtime error")

    full_message = e.full_message(highlight: true, order: :top).lines
    full_message[0].should.end_with? "\e[1mSome runtime error (\e[1;4mRuntimeError\e[m\e[1m)\e[m\n"

    full_message = e.full_message(highlight: true, order: :bottom).lines
    full_message[0].should == "\e[1mTraceback\e[m (most recent call last):\n"
    full_message[-1].should.end_with? "\e[1mSome runtime error (\e[1;4mRuntimeError\e[m\e[1m)\e[m\n"

    full_message = e.full_message(highlight: false, order: :top).lines
    full_message[0].should.end_with? "Some runtime error (RuntimeError)\n"

    full_message = e.full_message(highlight: false, order: :bottom).lines
    full_message[0].should == "Traceback (most recent call last):\n"
    full_message[-1].should.end_with? "Some runtime error (RuntimeError)\n"
