    h = Hash.new { 5 }
    h.clear
    h.default_proc.should_not == nil
