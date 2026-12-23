    thread = Thread.new { "hello" }.join
    thread.to_s.encoding.should == Encoding::BINARY
