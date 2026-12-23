      -> {
        eval "defined?(DefinedSpecs.side_effects / 2); 42"
      }.should complain(/warning: possibly useless use of defined\? in void context/, verbose: true)
