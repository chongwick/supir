      IO::Buffer.for(+"\xAA" * 8) do |buffer|
        # 0xAA = 10101010 => 4 bits per byte => 32 total
        buffer.bit_count.should == 32
      end
