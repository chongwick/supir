      string = +"test"

      IO::Buffer.for(string) do |buffer|
        buffer.source.should.equal?(string)
      end
