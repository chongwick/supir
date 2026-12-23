    e = RuntimeError.new("new error")
    e.define_singleton_method(:detailed_message) { |**| "DETAILED MESSAGE" }

    e.full_message.lines.first.should =~ /DETAILED MESSAGE/
