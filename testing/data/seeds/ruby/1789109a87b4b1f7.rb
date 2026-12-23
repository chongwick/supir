      a = proc {|x| x}.call(1, 2)
      a.should == 1

      a = proc {|x| x}.call(1, 2, 3)
      a.should == 1

      a = proc {|x:| x}.call(2, x: 1)
      a.should == 1
