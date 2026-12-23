        (0..127).each do |c|
          c.chr.encoding.should == Encoding::US_ASCII
        end
