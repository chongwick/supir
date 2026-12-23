        (0..127).each do |c|
          c.chr.bytes.to_a.should == [c]
        end
