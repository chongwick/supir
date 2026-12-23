      enum = [4, 2, 1, 5, 1, 3].rindex
      enum.should.instance_of?(Enumerator)
      enum.each { |x| x < 2 }.should == 4
