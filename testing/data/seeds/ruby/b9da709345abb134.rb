          10.downto(5).size.should == 6
          10.downto(1).size.should == 10
          10.downto(0).size.should == 11
          0.downto(0).size.should == 1
          -3.downto(-5).size.should == 3
