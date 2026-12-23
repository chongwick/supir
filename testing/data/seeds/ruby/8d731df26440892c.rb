        (128..255).each do |c|
          c.chr.bytes.to_a.should == [c]
        end
