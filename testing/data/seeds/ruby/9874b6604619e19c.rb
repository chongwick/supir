      IO::Buffer.for(+"\xFF") do |buffer|
        buffer.bit_count.should.is_a?(Integer)
      end
