    non_meta_character_terminators = [
      '!', '"', '#', '%', '&', "'", ',', '-', ':', ';', '@', '_', '`', '/', '=', '~'
    ]

    non_meta_character_terminators.each do |c|
      pattern = eval("%r" + c + "\\" + c + c)
      pattern.match(c).to_a.should == [c]
    end
