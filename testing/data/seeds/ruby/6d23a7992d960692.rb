    s  = "hello"
    s2 = "#{195.chr}#{192.chr}#{195.chr}"

    s.gsub!(/l/) { |bar| 195.chr }.encoding.should == Encoding::BINARY
    s2.gsub!("#{192.chr}") { |bar| "hello" }.encoding.should == Encoding::BINARY
