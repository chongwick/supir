      IO::Buffer.for(+"\xFF\x00\x0F") do |buffer|
        buffer.bit_count(0).should == 12  # offset=0 => entire buffer
        buffer.bit_count(1).should == 4   # offset=1 => 0x00 + 0x0F
        buffer.bit_count(2).should == 4   # offset=2 => 0x0F only
      end
