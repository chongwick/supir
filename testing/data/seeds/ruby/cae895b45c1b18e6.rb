    den = 9 * 10**342

    num = 1 * 10**344
    num.fdiv(den).should == 11.11111111111111

    num = 1 * 10**343
    num.fdiv(den).should == 1.1111111111111112

    num = 1 * 10**342
    num.fdiv(den).should == 0.1111111111111111

    num = 2 * 10**342
    num.fdiv(den).should == 0.2222222222222222

    num = 3 * 10**342
    num.fdiv(den).should == 0.3333333333333333

    num = 4 * 10**342
    num.fdiv(den).should == 0.4444444444444444

    num = 5 * 10**342
    num.fdiv(den).should == 0.5555555555555556

    num = 6 * 10**342
    num.fdiv(den).should == 0.6666666666666666

    num = 7 * 10**342
    num.fdiv(den).should == 0.7777777777777778

    num = 8 * 10**342
    num.fdiv(den).should == 0.8888888888888888

    num = 9 * 10**342
    num.fdiv(den).should == 1.0

    num = -5 * 10**342
    num.fdiv(den).should == -0.5555555555555556
