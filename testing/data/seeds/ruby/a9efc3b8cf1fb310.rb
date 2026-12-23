      (/abc/ == /abc/x).should == false
      (/abc/x == /abc/x).should == true
      (/abc/u == /abc/n).should == false
      (/abc/u == /abc/u).should == true
      (/abc/n == /abc/n).should == true
