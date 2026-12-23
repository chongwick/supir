    "hello".encode("US-ASCII").chars.each do |c|
      c.encoding.should == Encoding::US_ASCII
    end
