    IO.pipe do |read, write|
      select([read], [], [], 0).should == nil
      write.write 'data'
      select([read], [], [], 0).should == [[read], [], []]
    end
