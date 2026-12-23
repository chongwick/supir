    bad = true
    while true
      begin
        break
      ensure
        bad = false
      end
    end
    assert(!bad)
