          val = Marshal.load("\004\bl+\ab:wU")
          val.should == 1433877090
          val.class.should == Integer
