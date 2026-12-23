      inc = proc { |n| n + 1 }
      mul = proc { |n, m| n * m }

      (mul >> inc).call(2, 3).should == 7
