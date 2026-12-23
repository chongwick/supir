      a = [1, 2, 3].freeze

      a.product([1, 2]) { |p| p.first }.should == a
