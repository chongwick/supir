      IO::Buffer.for(+"\xFF") do |buffer|
        -> { buffer.bit_count(0, 2) }.should.raise(ArgumentError)
        -> { buffer.bit_count(1, 1) }.should.raise(ArgumentError)
      end
