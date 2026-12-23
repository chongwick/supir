        StandardError.new("").full_message.should !~ /unhandled exception/
        StandardError.new("non-empty").full_message.should !~ /unhandled exception/
