    begin
      srand 25
      a = Random.new_seed
      srand 25
      b = Random.new_seed
      a.should_not == b
    ensure
      srand Random.new_seed
    end
