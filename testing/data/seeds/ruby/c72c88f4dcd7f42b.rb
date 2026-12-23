      'string literal' =~ /(?<matched>str)(?<unmatched>lit)?/
      local_variables.should == []
