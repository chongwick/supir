    e = RuntimeError.new("Some runtime error")
    e.set_backtrace(["a.rb:1", "b.rb:2"])

    full_message = e.full_message
    full_message.should.include? "RuntimeError"
    full_message.should.include? "Some runtime error"
    full_message.should.include? "a.rb:1"
    full_message.should.include? "b.rb:2"
