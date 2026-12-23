    -> {
      -> { Array.new { raise } }.should_not.raise
    }.should complain(/warning: given block not used/, verbose: true)
