      Rational(10, 4).round(half: nil).should == 3
      Rational(10, 4).round(half: :up).should == 3
      Rational(10, 4).round(half: :down).should == 2
      Rational(10, 4).round(half: :even).should == 2
      Rational(-10, 4).round(half: nil).should == -3
      Rational(-10, 4).round(half: :up).should == -3
      Rational(-10, 4).round(half: :down).should == -2
      Rational(-10, 4).round(half: :even).should == -2
