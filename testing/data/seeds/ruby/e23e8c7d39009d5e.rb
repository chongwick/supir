      proc {|x,y| [x,y]}.call.should == [nil,nil]

      a = proc {|x,y| [x, y]}.call(1)
      a.should == [1,nil]
