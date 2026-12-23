      a = []
      returned_object = "chunky bacon"[1...-1].split { |str| a << str.capitalize }

      returned_object.should == "hunky baco"
      a.should == ["Hunky", "Baco"]
