      IO::Buffer.for(+"\xFF" * 9) do |buffer|
        buffer.bit_count.should == 72
      end
