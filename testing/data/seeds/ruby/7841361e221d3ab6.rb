      IO::Buffer.for(+"\x00\x00\x00") do |buffer|
        buffer.bit_count.should == 0
      end
