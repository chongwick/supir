      a = "İS"
      a.downcase!(:lithuanian)
      a.should == "i\u{307}s"
