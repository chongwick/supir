      array = "a\nb\nc\nd".lines
      lines = Enumerator.produce { array.shift }.take_while { |s| s }

      lines.should == ["a\n", "b\n", "c\n", "d"]
