      (1..10).clamp(..7).should == (1..7)
      (1..10).clamp(...7).should == (1...7)
      (1..5).clamp(...7).should == (1..5)

      (1..10).clamp(3..).should == (3..10)
      (1..).clamp(3..).should == (3..)
      (1...).clamp(3...).should == (3...)
