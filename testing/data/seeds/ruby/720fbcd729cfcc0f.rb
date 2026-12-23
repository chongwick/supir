      result = []

      enum = 5.downto(2)
      enum.each { |i| result << i }

      result.should == [5, 4, 3, 2]
