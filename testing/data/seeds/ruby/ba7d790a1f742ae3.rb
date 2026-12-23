          input = "chilled"
          interned = (-input)
          interned.frozen?.should == true
          interned.object_id.should_not == input.object_id
