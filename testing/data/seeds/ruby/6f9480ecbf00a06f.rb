    begin
      Object.const_missing("HelloMissing")
    rescue NameError => e
      e.message.should_not =~ / Object::/
    end
