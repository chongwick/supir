    -> {
      -> { [1, 2, 3].send(:initialize) { raise } }.should_not.raise
    }.should complain(/#{__FILE__}:#{__LINE__-1}: warning: given block not used/, verbose: true)
