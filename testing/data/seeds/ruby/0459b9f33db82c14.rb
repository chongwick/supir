      IO::Buffer.for(+"\xFF\x00\x0F") do |buffer|
        buffer.bit_count.should == 12
      end
