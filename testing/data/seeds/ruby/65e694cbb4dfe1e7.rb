        err = RuntimeError.new("")

        err.full_message.should =~ /unhandled exception/
        err.full_message(highlight: true).should =~ /unhandled exception/
        err.full_message(highlight: false).should =~ /unhandled exception/
