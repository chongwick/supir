      a = []
      returned_object = "l'été arrive bientôt"[1...-1].split { |str| a << str }

      returned_object.should == "'été arrive bientô"
      a.should == ["'été", "arrive", "bientô"]
