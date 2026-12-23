      m = /\A\u3042(.)(.)?(.)\z/u.match("\u3042\u3043\u3044")

      m.offset(1).should == [1, 2]
      m.offset(3).should == [2, 3]
