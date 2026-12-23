    message = Object.new
    def message.to_str; "DETAILED MESSAGE"; end

    e = RuntimeError.new("new error")
    e.define_singleton_method(:detailed_message) { |**| message }

    e.full_message.lines.first.should =~ /DETAILED MESSAGE/
