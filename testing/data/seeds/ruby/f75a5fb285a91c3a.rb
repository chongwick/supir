      r =  Regexp.new("(?<!dss)", Regexp::IGNORECASE)
      r.should =~ "✨"
