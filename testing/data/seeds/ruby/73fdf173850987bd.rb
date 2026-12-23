          input = :chilled.to_s
          duped = (+input)
          duped.frozen?.should == false
          duped.object_id.should_not == input.object_id
