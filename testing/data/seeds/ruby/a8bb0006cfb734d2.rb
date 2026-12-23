    IO::Buffer.for(+"12345") do |buffer|
      IO::Buffer.for(+"\xF8\x8F") do |mask|
        result = buffer ^ mask
        result.should_not.equal? buffer
        result.should.internal?
        result.size.should == buffer.size
        result.free
        buffer.get_string.should == "12345".b
      end
    end
