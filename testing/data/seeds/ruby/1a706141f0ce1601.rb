        (128..255).each do |c|
          c.chr.encoding.should == Encoding::BINARY
        end
