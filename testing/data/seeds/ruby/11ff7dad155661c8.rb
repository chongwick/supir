    thread = Thread.new { "hello" }.join
    thread.name = "平仮名"
    thread.to_s.should.include?("@平仮名")
    thread.to_s.encoding.should == Encoding::UTF_8
