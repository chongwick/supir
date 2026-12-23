    IO::Buffer.for(+"12345") do |buffer|
      result = buffer.not!
      result.should.equal? buffer
      result.should.external?
    end
