      0.upto(127) do |n|
        n.chr.ascii_only?.should == true
      end
