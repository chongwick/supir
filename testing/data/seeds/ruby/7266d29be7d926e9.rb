    (Rational(2, 3) % Rational(2, 3)).should == Rational(0, 1)
    (Rational(4, 3) % Rational(2, 3)).should == Rational(0, 1)
    (Rational(2, -3) % Rational(-2, 3)).should == Rational(0, 1)
    (Rational(0, -1) % -1).should == Rational(0, 1)

    (Rational(7, 4) % Rational(1, 2)).should == Rational(1, 4)
    (Rational(7, 4) % 1).should == Rational(3, 4)
    (Rational(7, 4) % Rational(1, 7)).should == Rational(1, 28)

    (Rational(3, 4) % -1).should == Rational(-1, 4)
    (Rational(1, -5) % -1).should == Rational(-1, 5)
