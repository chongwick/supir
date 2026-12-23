    expected = %w[
      .dotfile
      deeply/.dotfile
      subdir_one/.dotfile
    ]
    Dir.glob('**/.dotfile', base: ".").sort.should == expected
