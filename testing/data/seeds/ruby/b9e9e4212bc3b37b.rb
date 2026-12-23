    o = Object.new
    def o.to_s
      "object_with_to_s"
    end
    /#{o}/.should == /object_with_to_s/
