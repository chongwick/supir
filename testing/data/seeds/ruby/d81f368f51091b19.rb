      enum = "aaa".upto("baa", true)
      enum.should.instance_of?(Enumerator)
      enum.count.should == 26**2
