    thread, line = Thread.new { "hello" }, __LINE__
    thread.join
    thread.to_s.should =~ /^#<Thread:([^ ]*?) #{Regexp.escape __FILE__}:#{line} \w+>$/
