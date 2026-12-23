      range = Time.at(1_700_000_000)..Time.at(1_700_000_000 + 6)
      object = Object.new
      def object.<=>(other); nil; end
      range.include?(object).should == false
