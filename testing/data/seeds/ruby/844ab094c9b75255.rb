    meta_character_terminators = ["$", "^", "*", "+", ".", "?", "|", "}", ")", ">", "]"]

    meta_character_terminators.each do |c|
      pattern = eval("%r" + c + "\\" + c + c)
      pattern.should == eval("/\\#{c}/")
    end
