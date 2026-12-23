    [2 ** (1.size * 8 - 2), 0x8000000000000000].each do |max|
      [max - 1, max, max + 1].each do |num|
        num.gcd(num).should == num
        (-num).gcd(num).should == num
        (-num).gcd(-num).should == num
        num.gcd(-num).should == num
      end
    end
