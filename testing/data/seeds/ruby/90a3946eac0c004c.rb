    IO::Buffer.for(+"12345") do |buffer|
      IO::Buffer.for(+"\xF8\x8F") do |mask|
        result = buffer.xor!(mask)
        result.should.equal? buffer
        result.should.external?
      end
    end
