          input = "chilled"
          duped = (+input)
          duped.frozen?.should == false
          duped.object_id.should_not == input.object_id
