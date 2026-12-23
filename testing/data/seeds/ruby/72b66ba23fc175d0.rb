    IO::Buffer.for(+"12345") do |buffer|
      result = ~buffer
      result.should_not.equal? buffer
      result.should.internal?
      result.size.should == buffer.size
      result.free
    end
