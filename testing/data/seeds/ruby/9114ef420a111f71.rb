    e = RuntimeError.new("new error")
    e.define_singleton_method(:detailed_message) { |**| nil }

    e.full_message(highlight: false).lines.first.should =~ /RuntimeError/
    e.full_message(highlight: true).lines.first.should =~ /#{Regexp.escape("\e[1;4mRuntimeError\e[m")}/
