    expected = %w[
      .dotfile
      .dotsubdir/.dotfile
      deeply/.dotfile
      nested/.dotsubir/.dotfile
      subdir_one/.dotfile
    ]
    Dir.glob('**/.dotfile', File::FNM_DOTMATCH, base: ".").sort.should == expected
