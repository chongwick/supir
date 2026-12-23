    e = RuntimeError.new("new error")
    class << e
      undef :detailed_message
    end

    e.full_message(highlight: false).lines.first.should =~ /RuntimeError/
    e.full_message(highlight: true).lines.first.should =~ /#{Regexp.escape("\e[1;4mRuntimeError\e[m")}/
