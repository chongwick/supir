      IO::Buffer.for(+"\xFF\x00\x0F") do |buffer|
        buffer.bit_count(0, 1).should == 8  # just 0xFF
        buffer.bit_count(1, 1).should == 0  # just 0x00
        buffer.bit_count(2, 1).should == 4  # just 0x0F
        buffer.bit_count(1, 2).should == 4  # 0x00 + 0x0F
      end
