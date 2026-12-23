    begin
      throw :abc

    rescue UncaughtThrowError => e
      e.tag.should == :abc
    end
