      home = "/rubyspec_home"
      File.expand_path('~').should_not.frozen?
      File.expand_path('~', '/tmp/gumby/ddd').should_not.frozen?
      File.expand_path('~/a', '/tmp/gumby/ddd').should_not.frozen?
